var express = require('express');
var router = express.Router();
var { validateComment } = require('../utils/validateComment');
var { formatComment } = require('../utils/formatComment');

var FRIENDLY_SERVER_ERROR = 'Sorry, something went wrong on our end. Please try again in a moment.';

/* POST /api/comments: validate, store, and return the new comment as JSON. */
router.post('/', function (req, res) {
  var result = validateComment(req.body);

  // 400: the visitor's input was not acceptable. Tell them which field and why.
  if (Object.keys(result.errors).length > 0) {
    return res.status(400).json({ errors: result.errors });
  }

  // The "?" placeholders keep user text out of the SQL itself (no SQL injection).
  // created_at is not sent: the database fills it in with the server's time.
  req.db.query(
    'INSERT INTO comments (name, message) VALUES (?, ?);',
    [result.values.name, result.values.message],
    function (err, insertResult) {
      if (err) {
        console.error('Error saving comment:', err.code || err.message);
        return res.status(503).json({ error: FRIENDLY_SERVER_ERROR });
      }

      // Read the row back so the response includes the server-generated timestamp.
      req.db.query(
        'SELECT id, name, message, created_at FROM comments WHERE id = ?;',
        [insertResult.insertId],
        function (selectErr, rows) {
          if (selectErr || rows.length === 0) {
            console.error('Error reading saved comment:', selectErr ? (selectErr.code || selectErr.message) : 'row missing');
            return res.status(503).json({ error: FRIENDLY_SERVER_ERROR });
          }
          res.status(201).json({ comment: formatComment(rows[0]) });
        }
      );
    }
  );
});

module.exports = router;

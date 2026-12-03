var express = require('express');
var router = express.Router();
var { formatComment } = require('../utils/formatComment');

/* GET comments page: read stored comments from the database and render them. */
router.get('/', function (req, res) {
  // Newest first. id is a tie-breaker for comments posted in the same second.
  req.db.query(
    'SELECT id, name, message, created_at FROM comments ORDER BY created_at DESC, id DESC;',
    function (err, results) {
      if (err) {
        // Log the real error for us, but only show a friendly message to visitors.
        console.error('Error fetching comments:', err.code || err.message);
        return res.status(503).render('comments', {
          title: 'Comments',
          active: 'comments',
          comments: [],
          loadError: true
        });
      }
      res.render('comments', {
        title: 'Comments',
        active: 'comments',
        comments: results.map(function (row) { return formatComment(row); }),
        loadError: false
      });
    }
  );
});

module.exports = router;

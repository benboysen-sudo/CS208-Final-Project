var express = require('express');
var router = express.Router();
var { formatComment } = require('../utils/formatComment');
var { COMMENTS_PER_PAGE, getTotalPages, getPageNumber } = require('../utils/pagination');
var { MAX_NAME_LENGTH, MAX_MESSAGE_LENGTH } = require('../utils/validateComment');

// Make the length limits available to the template, so the character counter
// uses the same numbers the server enforces (one source of truth).
router.use(function (req, res, next) {
  res.locals.limits = { name: MAX_NAME_LENGTH, message: MAX_MESSAGE_LENGTH };
  next();
});

function renderError(res) {
  return res.status(503).render('comments', {
    title: 'Comments',
    active: 'comments',
    comments: [],
    loadError: true,
    pagination: null
  });
}

/* GET comments page: read one page of stored comments and render it.
   Page is chosen with ?page=2 and is handled on the server, so it works
   without JavaScript. */
router.get('/', function (req, res) {
  // First ask how many comments exist so we know how many pages there are.
  req.db.query('SELECT COUNT(*) AS total FROM comments;', function (countErr, countRows) {
    if (countErr) {
      // Log the real error for us, but only show a friendly message to visitors.
      console.error('Error counting comments:', countErr.code || countErr.message);
      return renderError(res);
    }

    var total = countRows[0].total;
    var totalPages = getTotalPages(total);
    var page = getPageNumber(req.query.page, totalPages);
    var offset = (page - 1) * COMMENTS_PER_PAGE;

    // Newest first. id is a tie-breaker for comments posted in the same second.
    req.db.query(
      'SELECT id, name, message, created_at FROM comments ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?;',
      [COMMENTS_PER_PAGE, offset],
      function (err, results) {
        if (err) {
          console.error('Error fetching comments:', err.code || err.message);
          return renderError(res);
        }
        res.render('comments', {
          title: 'Comments',
          active: 'comments',
          comments: results.map(function (row) { return formatComment(row); }),
          loadError: false,
          pagination: { page: page, totalPages: totalPages, total: total }
        });
      }
    );
  });
});

module.exports = router;

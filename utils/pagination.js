// pagination.js - helpers for splitting the comments list into pages.

const COMMENTS_PER_PAGE = 10;

// How many pages are needed for this many comments (always at least 1,
// so an empty list still counts as "page 1").
function getTotalPages(totalComments) {
  return Math.max(1, Math.ceil(totalComments / COMMENTS_PER_PAGE));
}

// Turns the ?page= value from the URL into a safe page number.
// The query string is user input, so anything that is not a positive whole
// number ("abc", "-3", "2.5", "") falls back to page 1, and a number past the
// end is clamped to the last page.
function getPageNumber(rawPage, totalPages) {
  const page = Number(rawPage);
  if (!Number.isInteger(page) || page < 1) return 1;
  return Math.min(page, totalPages);
}

module.exports = { COMMENTS_PER_PAGE, getTotalPages, getPageNumber };

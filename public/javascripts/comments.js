// comments.js - sends the comment form to the server without reloading the page.
//
// Data flow when the visitor clicks "Post Comment":
//   1. The submit event is intercepted here (no normal form submit).
//   2. fetch() sends the name and message as JSON to POST /api/comments.
//   3. The server validates, stores the comment, and replies with JSON.
//   4. On success we add the saved comment to the top of the list.
//      On a validation error we show the server's messages next to the fields.
//      If the server cannot be reached we show a friendly message.
(function () {
  var form = document.getElementById('comment-form');
  if (!form) return;

  var nameInput = document.getElementById('comment-name');
  var messageInput = document.getElementById('comment-message');
  var submitButton = document.getElementById('comment-submit');
  var status = document.getElementById('comment-form-status');
  var feed = document.getElementById('comments-feed');
  var fields = {
    name: { input: nameInput, error: document.getElementById('comment-name-error') },
    message: { input: messageInput, error: document.getElementById('comment-message-error') }
  };

  var counter = document.getElementById('comment-counter');
  var limitNotice = document.getElementById('comment-limit-notice');
  var maxLength = Number(messageInput.getAttribute('data-max-length')) || 500;
  var wasOverLimit = false;

  // Live character count. The textarea has no maxlength on purpose: a visitor
  // can still paste too much text, the counter warns them, and the server is
  // the one that actually enforces the limit.
  function updateCounter() {
    var length = messageInput.value.length;
    var over = length - maxLength;
    if (over > 0) {
      counter.textContent = length + ' / ' + maxLength + ' (' + over + ' over the limit)';
      counter.classList.add('char-counter--over');
    } else {
      counter.textContent = length + ' / ' + maxLength;
      counter.classList.remove('char-counter--over');
    }

    // Tell screen readers only when the over/under state changes, not on every key
    if ((over > 0) !== wasOverLimit) {
      wasOverLimit = over > 0;
      limitNotice.textContent = wasOverLimit
        ? 'Your comment is over the ' + maxLength + ' character limit.'
        : 'Your comment is within the character limit.';
    }
  }

  messageInput.addEventListener('input', updateCounter);

  var COMMENTS_PER_PAGE = 10;
  var REQUEST_TIMEOUT_MS = 10000;
  var isSubmitting = false;

  // ---------- Messages ----------

  function clearMessages() {
    Object.keys(fields).forEach(function (key) {
      fields[key].error.hidden = true;
      fields[key].error.textContent = '';
      fields[key].input.removeAttribute('aria-invalid');
    });
    status.hidden = true;
    status.textContent = '';
    status.classList.remove('form-status--error', 'form-status--success');
  }

  function showStatus(text, kind) {
    status.textContent = text;
    status.classList.remove('form-status--error', 'form-status--success');
    status.classList.add(kind === 'error' ? 'form-status--error' : 'form-status--success');
    status.hidden = false;
  }

  function showFieldErrors(errors) {
    var firstInvalid = null;
    Object.keys(fields).forEach(function (key) {
      if (errors[key]) {
        fields[key].error.textContent = errors[key];
        fields[key].error.hidden = false;
        fields[key].input.setAttribute('aria-invalid', 'true');
        if (!firstInvalid) firstInvalid = fields[key].input;
      }
    });
    // Move keyboard focus to the first problem so it is easy to fix
    if (firstInvalid) firstInvalid.focus();
  }

  // ---------- Showing the new comment ----------

  // Mirrors the markup in comments.pug. textContent (never innerHTML) is used so
  // anything the visitor typed can only ever be displayed as plain text.
  function buildCommentItem(comment) {
    var item = document.createElement('li');
    var article = document.createElement('article');
    article.className = 'comment';

    var header = document.createElement('header');
    header.className = 'comment__header';

    var name = document.createElement('h3');
    name.className = 'comment__name';
    name.textContent = comment.name;

    var time = document.createElement('time');
    time.className = 'comment__time';
    time.setAttribute('datetime', comment.createdAtISO);
    time.setAttribute('title', comment.createdAtFull);
    time.textContent = comment.timeAgo;

    var message = document.createElement('p');
    message.textContent = comment.message;

    header.appendChild(name);
    header.appendChild(time);
    article.appendChild(header);
    article.appendChild(message);
    item.appendChild(article);
    return item;
  }

  function getCommentList() {
    var list = document.getElementById('comment-list');
    if (!list) {
      // The page loaded while the database was down, so no list was drawn
      list = document.createElement('ol');
      list.id = 'comment-list';
      list.className = 'comment-list';
      feed.appendChild(list);
    }
    return list;
  }

  function addCommentToPage(comment) {
    var currentPage = Number(feed.getAttribute('data-page')) || 1;

    // Newest comments belong on page 1. If the visitor is on a later page,
    // point them there instead of inserting it into the wrong place.
    if (currentPage !== 1) {
      status.textContent = 'Thanks! Your comment was posted. ';
      var link = document.createElement('a');
      link.href = '/comments';
      link.textContent = 'View it on page 1.';
      status.appendChild(link);
      return;
    }

    var emptyNotice = document.getElementById('no-comments');
    if (emptyNotice) emptyNotice.remove();

    var list = getCommentList();
    list.insertBefore(buildCommentItem(comment), list.firstChild);

    // Keep page 1 at no more than 10 comments (the extra one moves to page 2)
    while (list.children.length > COMMENTS_PER_PAGE) {
      list.removeChild(list.lastChild);
    }
  }

  // ---------- Sending ----------

  function setSubmitting(value) {
    isSubmitting = value;
    submitButton.disabled = value;
    submitButton.textContent = value ? 'Posting...' : 'Post Comment';
    form.setAttribute('aria-busy', String(value));
  }

  function sendComment(payload) {
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, REQUEST_TIMEOUT_MS);

    return fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    }).then(function (response) {
      clearTimeout(timer);
      // The body might not be JSON (for example a proxy error page), so guard it
      return response.json().catch(function () { return {}; }).then(function (data) {
        return { ok: response.ok, status: response.status, data: data };
      });
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (isSubmitting) return; // ignore a second click while the first is still in flight

    clearMessages();
    setSubmitting(true);

    sendComment({ name: nameInput.value, message: messageInput.value })
      .then(function (result) {
        if (result.ok && result.data.comment) {
          form.reset();
          updateCounter(); // reset() does not fire an input event
          showStatus('Thanks! Your comment was posted.', 'success');
          addCommentToPage(result.data.comment);
        } else if (result.status === 400 && result.data.errors) {
          showFieldErrors(result.data.errors);
          showStatus('Please fix the problems below and try again.', 'error');
        } else {
          showStatus(result.data.error || 'Sorry, something went wrong. Please try again in a moment.', 'error');
        }
      })
      .catch(function () {
        // fetch itself failed: server down, no connection, or the request timed out
        showStatus("We couldn't reach the server. Check your connection and try again in a moment.", 'error');
      })
      .then(function () {
        setSubmitting(false);
      });
  });
})();

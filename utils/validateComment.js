// validateComment.js - server-side validation and sanitizing for new comments.
// The browser can be bypassed (curl, DevTools, a modified form), so every rule
// that matters is enforced here, not only in front-end JavaScript.

const MAX_NAME_LENGTH = 50;      // matches comments.name VARCHAR(50)
const MAX_MESSAGE_LENGTH = 500;  // matches comments.message VARCHAR(500)

// Remove HTML tags and invisible control characters, then trim the ends.
// Tags are stripped so markup like <script> or <img onerror=...> is never
// stored. Output is also escaped when the page is rendered (defense in depth).
function sanitize(text) {
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

// Returns { errors, values }. errors is empty when the input is valid.
function validateComment(body) {
  const errors = {};
  const values = {};
  const input = body && typeof body === 'object' ? body : {};

  const fields = [
    { key: 'name', label: 'Name', max: MAX_NAME_LENGTH },
    { key: 'message', label: 'Comment', max: MAX_MESSAGE_LENGTH }
  ];

  fields.forEach(function (field) {
    const raw = input[field.key];

    // Must be a string (JSON could send numbers, arrays or objects)
    if (typeof raw !== 'string') {
      errors[field.key] = field.label + ' is required.';
      return;
    }

    const clean = sanitize(raw);

    if (clean.length === 0) {
      // Covers empty, whitespace-only, and input that was only HTML tags
      errors[field.key] = field.label + ' is required.';
    } else if (clean.length > field.max) {
      errors[field.key] = field.label + ' must be ' + field.max + ' characters or fewer.';
    } else {
      values[field.key] = clean;
    }
  });

  return { errors: errors, values: values };
}

module.exports = { validateComment, MAX_NAME_LENGTH, MAX_MESSAGE_LENGTH };

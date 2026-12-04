const express = require('express');
const path = require('path');
const createError = require('http-errors');
const { dbMiddleware} = require('./bin/db');


const indexRouter = require('./routes/index');
const menuRouter = require('./routes/menu');
const aboutRouter = require('./routes/about');
const commentsRouter = require('./routes/comments');
const commentsApiRouter = require('./routes/commentsApi');
//add more handlers here

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');


app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(dbMiddleware);
app.use('/', indexRouter);
app.use('/menu', menuRouter);
app.use('/about', aboutRouter);
app.use('/comments', commentsRouter);
app.use('/api/comments', commentsApiRouter);
//add more routes here

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // API requests (e.g. malformed JSON) get a short JSON message, never a stack trace
  if (req.originalUrl.startsWith('/api/')) {
    const status = err.status || 500;
    return res.status(status).json({
      error: status < 500
        ? 'That request could not be understood. Please check what you entered and try again.'
        : 'Sorry, something went wrong on our end. Please try again in a moment.'
    });
  }

  // Visitors only ever see a friendly page (see views/error.pug).
  // The real error goes to the server console for us to read.
  const status = err.status || 500;
  if (status >= 500) {
    console.error('Unhandled error:', err);
  }

  res.status(status);
  res.render('error', { title: status === 404 ? 'Page Not Found' : 'Something Went Wrong', status: status });
});

module.exports = app;

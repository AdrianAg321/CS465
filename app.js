// app.js

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var hbs = require('hbs');

// ROUTES
var indexRouter = require('./app_server/routes/index.js');
var travlrRouter = require('./app_server/routes/travel.js');

var app = express();

// VIEW ENGINE SETUP
app.set('views', path.join(__dirname, 'app_server', 'routes', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(
  path.join(__dirname, 'app_server', 'routes', 'views', 'partials')
);

// (Optional) log to confirm at runtime
console.log('Views directory:', path.join(__dirname, 'app_server', 'routes', 'views'));

// MIDDLEWARE
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ROUTES
app.use('/', indexRouter);
app.use('/travel', travlrRouter);

// CATCH 404 AND FORWARD TO ERROR HANDLER
app.use(function (req, res, next) {
  next(createError(404));
});

// ERROR HANDLER
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

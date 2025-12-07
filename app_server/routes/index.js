// app_server/routes/index.js

var express = require('express');
var router = express.Router();

var ctrlMain = require('../controllers/main');

// Home page route
router.get('/', ctrlMain.index);

module.exports = router;

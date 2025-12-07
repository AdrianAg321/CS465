// app_server/routes/travel.js
var express = require('express');
var router = express.Router();

// link to the travel controller (server-side views)
var ctrlTravel = require('../controllers/travel');

// GET /travel
router.get('/', ctrlTravel.travel);

module.exports = router;

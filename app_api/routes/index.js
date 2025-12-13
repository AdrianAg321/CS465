const express = require("express");
const router = express.Router();

const authController = require("../controllers/authentication");
const tripsController = require("../controllers/trips");

//  AUTH ROUTES
router.post("/login", authController.login);
router.post("/register", authController.register);

//  TRIP ROUTES
router.get("/trips", tripsController.tripsList);
router.get("/trips/:tripCode", tripsController.tripsFindByCode);
router.post("/trips", tripsController.tripsAddTrip);
router.put("/trips/:tripCode", tripsController.tripsUpdateTrip);

module.exports = router;

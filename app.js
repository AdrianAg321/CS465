// app.js
require("dotenv").config();

const express = require("express");
const logger = require("morgan");
const passport = require("passport");

require("./app_api/models/db");
require("./app_api/config/passport"); // adjusted

const apiRouter = require("./app_api/routes/index");

const app = express();

app.use(logger("dev"));
app.use(express.json());

// Initialize passport
app.use(passport.initialize());

// CORS
app.use("/api", (req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:4200");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.use("/api", apiRouter);

// HARD FAIL 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

module.exports = app;

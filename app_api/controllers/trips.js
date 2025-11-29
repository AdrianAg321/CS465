const mongoose = require('mongoose');
require('../models/travlr');              // make sure schema is loaded

// Register model
const Model = mongoose.model('trips');

// GET /trips - lists all trips
const tripsList = async (req, res) => {
  const q = await Model.find().exec();    // no filter, return all records

  if (!q) {
    return res
      .status(404)
      .json(q);
  } else {
    return res
      .status(200)
      .json(q);
  }
};

// GET /trips/:tripCode - return a single trip
const tripsFindByCode = async (req, res) => {
  const tripCode = req.params.tripCode;

  const q = await Model
    .find({ code: tripCode })
    .exec();

  if (!q || q.length === 0) {
    return res
      .status(404)
      .json({ message: 'Trip not found' });
  } else {
    return res
      .status(200)
      .json(q);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};

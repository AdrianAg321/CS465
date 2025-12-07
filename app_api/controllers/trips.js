const Trip = require('../models/travel');

// GET all trips
const tripsList = async (req, res) => {
  const q = await Trip.find({});
  return res.status(200).json(q);
};

// GET trip by code
const tripsFindByCode = async (req, res) => {
  const q = await Trip.findOne({ code: req.params.tripCode });

  if (!q) {
    return res.status(404).json({ message: 'Trip not found' });
  }

  return res.status(200).json(q);
};

// POST add a new trip
const tripsAddTrip = async (req, res) => {
  const newTrip = new Trip({
    code: req.body.code,
    name: req.body.name,
    length: req.body.length,
    start: req.body.start,
    resort: req.body.resort,
    perPerson: req.body.perPerson,
    image: req.body.image,
    description: req.body.description,
  });

  try {
    const trip = await newTrip.save();
    return res.status(201).json(trip);
  } catch (err) {
    return res.status(400).json(err);
  }
};

// PUT update an existing trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const q = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
      },
      { new: true }
    ).exec();

    if (!q) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    return res.status(201).json(q);
  } catch (err) {
    return res.status(400).json(err);
  }
};

// EXPORT ALL METHODS
module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip
};

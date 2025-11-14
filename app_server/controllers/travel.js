var fs = require('fs');

// Load trips from JSON file
var trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')
);

// GET travel view
var travel = function (req, res) {
  res.render('travel', {
    title: 'Travlr Getaways',
    trips: trips
  });
};

module.exports = {
  travel
};

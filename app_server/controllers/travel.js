// app_server/controllers/travel.js

const travel = (req, res) => {
  res.render('travel', { title: 'Travlr Getaways' });
};

module.exports = {
  travel
};

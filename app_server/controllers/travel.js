// app_server/controllers/travel.js

// Base URL for our API
const apiOptions = {
  server: 'http://localhost:3000'
};

const travel = (req, res) => {
  const path = '/api/trips';
  const url = apiOptions.server + path;

  // Call the API
  fetch(url)
    .then(apiRes => {
      if (!apiRes.ok) {
        throw new Error(`API responded with status ${apiRes.status}`);
      }
      return apiRes.json();
    })
    .then(json => {
      // console.log(json);   // useful for debugging
      res.render('travel', {
        title: 'Travlr Getaways',
        trips: json           // trips from the API
      });
    })
    .catch(err => {
      // if something goes wrong, show the error view
      res.status(500);
      res.render('error', {
        message: err.message,
        error: err
      });
    });
};

module.exports = {
  travel
};

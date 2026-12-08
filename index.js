// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

// Test 7 & 8: Empty date parameter -> return current time
app.get("/api", function (req, res) {
  const now = new Date();
  res.json({
    unix: now.getTime(),       // Number (milliseconds since Jan 1, 1970)
    utc: now.toUTCString()     // String formatted like "Thu, 01 Jan 1970 00:00:00 GMT"
  });
});

// Tests 2–6: Date parameter provided (/api/:date)
app.get("/api/:date", function (req, res) {
  const dateParam = req.params.date;

  // If digits-only (e.g. "1451001600000"), convert String -> Number first
  const date = /^-?\d+$/.test(dateParam)
    ? new Date(Number(dateParam))
    : new Date(dateParam);

  // Test 6: Invalid date check (NaN means invalid)
  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  // Tests 2–5: Valid date response
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});

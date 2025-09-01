const express = require('express');
const routes = require('./routes/router');
const dotenv = require('dotenv');
const fs = require("fs");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/' , routes);

// Load data file (big list of names)
const names = JSON.parse(fs.readFileSync("names.json", "utf8"));

// Serve static HTML from public folder
app.use(express.static(path.join(__dirname, "public")));

// API endpoint for search
app.get("/search", (req, res) => {
  const query = req.query.q?.toLowerCase() || "";
  if (!query) return res.json([]);

  // Filter names (first 10 matches)
  const results = names
    .filter(name => name.toLowerCase().includes(query))
    .slice(0, 10);

  res.json(results);
});

app.use(express.static('public')); 

app.listen(port, () => console.log(`Server running on port ${port}`));
const express = require("express");
const app = express();
const path = require("path");

// Load JSON properly from data folder
const items = require("./data/items.json");

// Serve public folder
app.use(express.static(path.join(__dirname, "public")));

// API to send JSON data
app.get("/api/items", (req, res) => {
    res.json(items);
});

// Run Server
app.listen(3001, () => {
    console.log("Server running at http://localhost:3001");
});

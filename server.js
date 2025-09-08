const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

// Load JSON data
const data = JSON.parse(fs.readFileSync("allareasname2.json", "utf8"));

// Root endpoint
app.get("/", (req, res) => {
  res.send("Vadodara Societies API is running...");
});

// Get all data
app.get("/api/areas", (req, res) => {
  res.json(data);
});

// Get societies by area
app.get("/api/areas/:area", (req, res) => {
  const area = req.params.area;
  const societies = data.vadodara_societies_by_area[area];
  if (societies) {
    res.json({ area, societies });
  } else {
    res.status(404).json({ error: "Area not found" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

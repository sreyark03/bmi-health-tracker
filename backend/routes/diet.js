const express = require("express");
const router = express.Router();
const db = require("../db");

// TEST GET
router.get("/", (req, res) => {
  res.send("Diet API is working");
});

// GET diet by category
router.get("/:category", (req, res) => {
  const category = req.params.category;

  const sql = "SELECT * FROM diet_plans WHERE bmi_category = ?";
  db.query(sql, [category], (err, results) => {
    if (err) return res.status(500).json({ error: err });

    res.json(results);
  });
});

module.exports = router;

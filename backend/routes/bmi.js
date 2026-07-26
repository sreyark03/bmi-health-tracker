const express = require("express");
const router = express.Router();
const db = require("../db");
const { authenticateToken } = require("../middleware/auth");

// SAVE BMI (Protected)
router.post("/calculate", authenticateToken, (req, res) => {
  const { height, weight } = req.body;
  const userId = req.user.id;

  const h = height / 100;
  const bmi = (weight / (h * h)).toFixed(2);

  let category = "";
  if (bmi < 18.5) category = "underweight";
  else if (bmi < 25) category = "normal";
  else if (bmi < 30) category = "overweight";
  else category = "obese";

  const sql =
    "INSERT INTO bmi_history (user_id, height, weight, bmi, bmi_category) VALUES (?, ?, ?, ?, ?)";
  
  db.query(sql, [userId, height, weight, bmi, category], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "BMI saved" });
  });
});

// FETCH HISTORY (Protected - only user's own history)
router.get("/history", authenticateToken, (req, res) => {
  const userId = req.user.id;
  const sql = "SELECT * FROM bmi_history WHERE user_id = ? ORDER BY created_at DESC";
  
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

module.exports = router;
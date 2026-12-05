const express = require("express");
const db = require("../database");

const router = express.Router();

// POST /api/feedback  -> save a new feedback message
router.post("/", (req, res) => {
  const name = (req.body.name || "").trim().slice(0, 50);
  const message = (req.body.message || "").trim().slice(0, 500);
  const rating = Number(req.body.rating) || null;

  // Basic checks
  if (message.length < 3) {
    return res.status(400).json({ error: "Please write a message." });
  }
  if (rating !== null && (rating < 1 || rating > 5)) {
    return res.status(400).json({ error: "Rating must be 1 to 5." });
  }

  // Save into the database
  db.prepare(
    "INSERT INTO feedback (name, message, rating) VALUES (?, ?, ?)"
  ).run(name, message, rating);

  res.json({ success: true });
});

module.exports = router;
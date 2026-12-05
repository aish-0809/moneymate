const express = require("express");
const db = require("../database");

const router = express.Router();

// POST /api/budgets -> save one calculator result
router.post("/", (req, res) => {
  const browserId = String(req.body.browserId || "").slice(0, 60);
  const income = Math.round(Number(req.body.income));
  const needs = Math.round(Number(req.body.needs)) || 0;
  const wants = Math.round(Number(req.body.wants)) || 0;

  if (browserId.length < 8) {
    return res.status(400).json({ error: "Missing browser ID." });
  }
  if (!(income > 0) || needs < 0 || wants < 0) {
    return res.status(400).json({ error: "Please enter valid amounts." });
  }

  // The server calculates savings itself, so it never trusts the browser's number
  const savings = income - needs - wants;

  db.prepare(
    "INSERT INTO budgets (browser_id, income, needs, wants, savings) VALUES (?, ?, ?, ?, ?)"
  ).run(browserId, income, needs, wants, savings);

  res.json({ success: true });
});

// GET /api/budgets/:browserId -> the last 10 results of this browser
router.get("/:browserId", (req, res) => {
  const rows = db.prepare(
    "SELECT id, income, needs, wants, savings, created_at " +
    "FROM budgets WHERE browser_id = ? ORDER BY id DESC LIMIT 10"
  ).all(req.params.browserId);

  res.json(rows);
});

module.exports = router;
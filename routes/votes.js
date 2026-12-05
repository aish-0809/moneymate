const express = require("express");
const db = require("../database");

const router = express.Router();

// Only these pages are allowed to receive votes
const allowedPages = ["banking", "savings", "fraud"];

// POST /api/votes  -> save one vote
router.post("/", (req, res) => {
  const page = req.body.page;
  const helpful = req.body.helpful === true ? 1 : 0;

  if (!allowedPages.includes(page)) {
    return res.status(400).json({ error: "Unknown page." });
  }

  db.prepare("INSERT INTO votes (page, helpful) VALUES (?, ?)").run(page, helpful);
  res.json({ success: true });
});

// GET /api/votes/banking  -> get the counts for one page
router.get("/:page", (req, res) => {
  const page = req.params.page;

  if (!allowedPages.includes(page)) {
    return res.status(400).json({ error: "Unknown page." });
  }

  const row = db.prepare(
    "SELECT " +
    "COALESCE(SUM(helpful = 1), 0) AS yes, " +
    "COALESCE(SUM(helpful = 0), 0) AS no " +
    "FROM votes WHERE page = ?"
  ).get(page);

  res.json({ yes: row.yes, no: row.no });
});

module.exports = router;
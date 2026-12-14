const express = require("express");
const db = require("../database");

const router = express.Router();

// Only these categories are accepted (the server never trusts the browser)
const EXPENSE_CATEGORIES = [
  "food", "rent", "utilities", "farming", "health", "school",
  "loan", "mobile", "travel", "festival", "shopping", "other"
];

function validBrowserId(id) {
  return typeof id === "string" && id.length >= 8 && id.length <= 60;
}

// POST /api/tracker -> add one income or expense entry
router.post("/", (req, res) => {
  const browserId = String(req.body.browserId || "");
  const kind = req.body.kind === "income" ? "income" : "expense";
  const amount = Math.round(Number(req.body.amount));
  const category = kind === "income" ? "income" : String(req.body.category || "");
  const note = String(req.body.note || "").trim().slice(0, 60);
  const date = String(req.body.date || "");

  if (!validBrowserId(browserId)) {
    return res.status(400).json({ error: "Missing browser ID." });
  }
  if (!(amount > 0) || amount > 10000000) {
    return res.status(400).json({ error: "Please enter a valid amount." });
  }
  if (kind === "expense" && !EXPENSE_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: "Unknown category." });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(new Date(date).getTime())) {
    return res.status(400).json({ error: "Please choose a valid date." });
  }

  const count = db.prepare("SELECT COUNT(*) AS n FROM expenses WHERE browser_id = ?").get(browserId).n;
  if (count >= 5000) {
    return res.status(400).json({ error: "Too many entries saved." });
  }

  const info = db.prepare(
    "INSERT INTO expenses (browser_id, kind, category, amount, note, spent_on) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(browserId, kind, category, amount, note, date);

  res.json({ success: true, id: Number(info.lastInsertRowid) });
});

// GET /api/tracker/:browserId?year=2026 -> all entries of that year and the year before
router.get("/:browserId", (req, res) => {
  if (!validBrowserId(req.params.browserId)) return res.json([]);
  const year = parseInt(req.query.year, 10) || new Date().getFullYear();
  const from = (year - 1) + "-01-01";
  const to = year + "-12-31";

  const rows = db.prepare(
    "SELECT id, kind, category, amount, note, spent_on FROM expenses " +
    "WHERE browser_id = ? AND spent_on >= ? AND spent_on <= ? ORDER BY spent_on DESC, id DESC"
  ).all(req.params.browserId, from, to);

  res.json(rows);
});

// DELETE /api/tracker/:browserId/:id -> delete one entry (only your own)
router.delete("/:browserId/:id", (req, res) => {
  if (!validBrowserId(req.params.browserId)) return res.status(400).json({ error: "Bad ID." });
  db.prepare("DELETE FROM expenses WHERE id = ? AND browser_id = ?")
    .run(Number(req.params.id), req.params.browserId);
  res.json({ success: true });
});

module.exports = router;

// 1. Load SQLite. It is built into Node.js (version 22.13 or newer),
//    so nothing extra has to be installed or compiled.
const { DatabaseSync } = require("node:sqlite");

// 2. Open (or create) the database file
const db = new DatabaseSync("moneymate.db");

// 3. Create the three tables if they don't exist yet
db.exec(`
  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    message TEXT NOT NULL,
    rating INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS budgets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    browser_id TEXT NOT NULL,
    income INTEGER NOT NULL,
    needs INTEGER NOT NULL,
    wants INTEGER NOT NULL,
    savings INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    browser_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    category TEXT NOT NULL,
    amount INTEGER NOT NULL,
    note TEXT,
    spent_on TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_expenses_browser ON expenses (browser_id, spent_on);

  CREATE TABLE IF NOT EXISTS votes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page TEXT NOT NULL,
    helpful INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// 4. Share the database with other files
module.exports = db;
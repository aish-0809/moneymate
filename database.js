// 1. Load the SQLite library
const Database = require("better-sqlite3");

// 2. Open (or create) the database file
const db = new Database("moneymate.db");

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

  CREATE TABLE IF NOT EXISTS votes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page TEXT NOT NULL,
    helpful INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// 4. Share the database with other files
module.exports = db;
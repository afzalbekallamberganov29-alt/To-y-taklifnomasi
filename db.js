const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'data', 'app.db'));

db.exec(`
CREATE TABLE IF NOT EXISTS invitations (
  slug TEXT PRIMARY KEY,
  edit_token TEXT NOT NULL,
  theme TEXT NOT NULL DEFAULT 'milliy',
  groom_name TEXT NOT NULL,
  bride_name TEXT NOT NULL,
  parent_names TEXT DEFAULT '',
  event_date TEXT NOT NULL,
  venue_name TEXT DEFAULT '',
  venue_map_link TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  telegram_chat_id TEXT DEFAULT '',
  telegram_group_link TEXT DEFAULT '',
  photo1 TEXT DEFAULT '',
  photo2 TEXT DEFAULT '',
  photo3 TEXT DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rsvps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,
  guest_name TEXT DEFAULT '',
  response TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`);

module.exports = db;

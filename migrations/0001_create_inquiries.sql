CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reference_id TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  company TEXT DEFAULT '',
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  role TEXT DEFAULT '',
  region TEXT DEFAULT '',
  product TEXT DEFAULT '',
  tonnage TEXT DEFAULT '',
  message TEXT DEFAULT '',
  lang TEXT DEFAULT 'fr',
  country TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  notes TEXT DEFAULT '',
  sheets_status TEXT NOT NULL DEFAULT 'not_configured',
  sheets_synced_at TEXT DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries (status);

-- Choices the site owner makes in the owner dashboard, for the whole platform.
CREATE TABLE IF NOT EXISTS platform_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated TEXT NOT NULL,
  updated_by TEXT NOT NULL
);

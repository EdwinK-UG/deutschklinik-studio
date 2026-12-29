-- Reports from interactive Verstehen examples. The context contains only the
-- selected example and the on-screen German text. No learner identifiers.
CREATE TABLE IF NOT EXISTS grammar_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created TEXT NOT NULL,
  day TEXT NOT NULL,
  visitor TEXT NOT NULL,
  chapter INTEGER NOT NULL,
  context TEXT NOT NULL,
  topic TEXT NOT NULL,
  note TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS grammar_feedback_daily ON grammar_feedback(day,visitor);

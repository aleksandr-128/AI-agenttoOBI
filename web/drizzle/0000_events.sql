CREATE TABLE events (
  seq INTEGER PRIMARY KEY,
  timestamp TEXT NOT NULL,
  category TEXT NOT NULL,
  action TEXT NOT NULL,
  reason TEXT NOT NULL,
  zone TEXT NOT NULL,
  ticket TEXT NOT NULL,
  status TEXT NOT NULL,
  prev_hash TEXT NOT NULL UNIQUE,
  hash TEXT NOT NULL UNIQUE
);

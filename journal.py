import sqlite3
from datetime import datetime, timezone


def connect(path):
    db = sqlite3.connect(path)
    db.executescript("""
        CREATE TABLE IF NOT EXISTS events (
            case_id TEXT, activity TEXT, timestamp TEXT, category TEXT, action TEXT
        );
        CREATE TABLE IF NOT EXISTS tickets (
            code TEXT PRIMARY KEY, category TEXT, zone TEXT, status TEXT
        );
    """)
    return db


def event(db, case, activity, category, action):
    now = datetime.now(timezone.utc).isoformat()
    db.execute("INSERT INTO events VALUES (?,?,?,?,?)", (case, activity, now, category, action))


def report(db):
    rows = db.execute("""
        SELECT category, action, count(*) FROM events
        WHERE activity='решение' GROUP BY category, action ORDER BY category, action
    """)
    return '\n'.join(f'{cat} / {action}: {n}' for cat, action, n in rows) or 'Журнал пуст.'

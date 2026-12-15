import hashlib
import json
import sqlite3
from datetime import datetime, timezone


# Готовим таблицы SQLite и достраиваем цепочку для старого журнала без хэшей.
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
    try:
        with db:
            db.execute("BEGIN IMMEDIATE")
            columns = {row[1] for row in db.execute("PRAGMA table_info(events)")}
            if "hash" not in columns and "prev_hash" not in columns:
                db.execute("ALTER TABLE events ADD COLUMN prev_hash TEXT")
                db.execute("ALTER TABLE events ADD COLUMN hash TEXT")
                previous = GENESIS
                for index, *values in db.execute("SELECT rowid, "+FIELDS+" FROM events ORDER BY rowid"):
                    current = digest(values, previous)
                    db.execute("UPDATE events SET prev_hash=?, hash=? WHERE rowid=?", (previous,current,index))
                    previous = current
    except Exception:
        db.close()
        raise
    return db


GENESIS = "0"*64
FIELDS = "case_id,activity,timestamp,category,action"


# Порядок полей и компактная запись JSON важны для воспроизводимости SHA-256.
def digest(values, previous):
    payload = json.dumps([previous, *values], ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


# До чтения последнего хэша занимаем транзакцию записи, чтобы два события
# не сослались на одну строку. Для первого события берём 64 нуля.
def event(db, case, activity, category, action):
    now = datetime.now(timezone.utc).isoformat()
    if not db.in_transaction:
        db.execute("BEGIN IMMEDIATE")
    tail = db.execute("SELECT hash FROM events ORDER BY rowid DESC LIMIT 1").fetchone()
    previous = tail[0] if tail else GENESIS
    values = (case, activity, now, category, action)
    db.execute("INSERT INTO events VALUES (?,?,?,?,?,?,?)", (*values, previous, digest(values, previous)))


# Считаем только решения, исключая запросы отчёта, чтобы не удваивать число обращений.
def report(db):
    rows = db.execute("""
        SELECT category, action, count(*) FROM events
        WHERE activity='решение' AND category!='отчёт' GROUP BY category, action ORDER BY category, action
    """)
    details = []
    total = transferred = 0
    for cat, action, count in rows:
        details.append(f'{cat} / {action}: {count}')
        total += count
        if action == 'передано':
            transferred += count
    if not total:
        return 'Журнал пуст.'
    return '\n'.join([f'Обращений: {total}. Передано дежурному: {transferred}.', *details])

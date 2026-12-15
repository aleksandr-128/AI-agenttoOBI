"""Проверка экспорта журнала веб-чата без доступа к серверу."""
import argparse
import hashlib
import json
import sys
from pathlib import Path

FIELDS = ('seq', 'timestamp', 'category', 'action', 'reason', 'zone', 'ticket', 'status')


# Проверяем состав полей, нумерацию и цепочку выгрузки D1. Порядок значений
# должен совпадать с eventHash в worker/index.js.
def verify(rows):
    if not isinstance(rows, list):
        raise ValueError('Ожидался JSON-массив событий')
    previous = '0' * 64
    for number, row in enumerate(rows, 1):
        if not isinstance(row, dict) or set(row) != {*FIELDS, 'prev_hash', 'hash'}:
            raise ValueError(f'Некорректная запись {number}')
        values = [previous, *(row[field] for field in FIELDS)]
        payload = json.dumps(values, ensure_ascii=False, separators=(',', ':'))
        digest = hashlib.sha256(payload.encode('utf-8')).hexdigest()
        if row['seq'] != number or row['prev_hash'] != previous or row['hash'] != digest:
            raise ValueError(f'Нарушена цепочка в строке {number}')
        previous = digest
    return previous


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('file', type=Path)
    parser.add_argument('--head', help='Ранее сохранённый хеш последней записи этого экспорта')
    args = parser.parse_args()
    try:
        entries = json.load(sys.stdin) if args.file == Path('-') else json.loads(args.file.read_text(encoding='utf-8'))
        head = verify(entries)
        if args.head and args.head != head:
            raise ValueError('Конечный хеш отличается от контрольного')
        print(f'Цепочка корректна. Проверено записей: {len(entries)}. SHA-256: {head}')
    except (ValueError, OSError) as exc:
        parser.exit(1, f'{exc}\n')

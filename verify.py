"""Проверка SQLite-журнала без записи и миграции."""
import argparse
import sqlite3
from pathlib import Path
from contextlib import closing
from journal import FIELDS, GENESIS, digest


# Сверяем ссылку на предыдущую запись и заново вычисляем хэш текущей.
# При первом несовпадении сообщаем номер строки.
def verify(path):
    previous = GENESIS
    count = 0
    with closing(sqlite3.connect(path.resolve().as_uri() + '?mode=ro', uri=True)) as db:
        for index, *values, link, stored in db.execute(
            "SELECT rowid," + FIELDS + ",prev_hash,hash FROM events ORDER BY rowid"
        ):
            if link != previous or stored != digest(values, previous):
                raise ValueError(f'Нарушена цепочка в строке {index}')
            previous = stored
            count += 1
    return count


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('database', type=Path)
    try:
        print('Цепочка корректна. Проверено записей:', verify(parser.parse_args().database))
    except (sqlite3.Error, ValueError) as error:
        parser.exit(1, str(error)+'\n')

"""Демонстрация на двух временных файлах без доступа к рабочей базе."""
import shutil
import sqlite3
import subprocess
import sys
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory

from agent import handle
from journal import connect


def check(path, expected_code, expected_message):
    result = subprocess.run(
        [sys.executable, str(Path(__file__).with_name('verify.py')), str(path)],
        capture_output=True, text=True)
    message = (result.stdout + result.stderr).strip()
    print(f'{path.name} (код {result.returncode}) — {message}')
    if result.returncode != expected_code or expected_message not in message:
        raise RuntimeError('Неожиданный результат проверки')


def main():
    with TemporaryDirectory() as folder:
        source = Path(folder) / 'original.sqlite'
        copy = Path(folder) / 'changed.sqlite'
        with closing(connect(source)) as db:
            handle(db, '/ticket сбой Б')
        check(source, 0, 'Проверено записей: 2')
        shutil.copyfile(source, copy)
        with closing(sqlite3.connect(copy)) as db, db:
            db.execute("UPDATE events SET action='ответ' WHERE rowid=2")
        print('В копии изменено поле action строки 2 с «передано» на «ответ».')
        check(copy, 1, 'Нарушена цепочка в строке 2')
        check(source, 0, 'Проверено записей: 2')


if __name__ == '__main__':
    main()

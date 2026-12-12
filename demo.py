"""Показ проекта на защите. Все файлы создаются во временной папке."""
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

from agent import handle
from journal import connect
from contextlib import closing


def run(script, *args):
    subprocess.run([sys.executable, str(Path(__file__).with_name(script)), *args], check=True)


def main():
    with TemporaryDirectory() as folder:
        db_path = Path(folder) / 'defense.sqlite'
        export = Path(folder) / 'events.csv'
        print('1. Вопрос, обращение к дежурному и отчёт', flush=True)
        with closing(connect(db_path)) as db:
            def ask(message):
                reply = handle(db, message)
                print('> ' + message, reply, sep='\n', flush=True)
                return reply

            ask('Как называется сеть?')
            ask('Нужен оператор')
            ask('/ticket помощь А')
            code, = db.execute('SELECT code FROM tickets').fetchone()
            status = '/status ' + code
            if ask(status) != 'в очереди':
                raise RuntimeError('Заявка не попала в очередь')
            ask('/report')

        print('\n2. Очередь и закрытие заявки', flush=True)
        run('main.py', '--db', db_path, '--queue')
        run('main.py', '--db', db_path, '--close', code)
        with closing(connect(db_path)) as db:
            if ask(status) != 'закрыта':
                raise RuntimeError('Заявка не закрыта')

        print('\n3. Проверка журнала и анализ CSV', flush=True)
        run('verify.py', db_path)
        run('main.py', '--db', db_path, '--export', export)
        run('analyze.py', export)

        print('\n4. Изменение одной записи на отдельном примере', flush=True)
        run('demo_verify.py')


if __name__ == '__main__':
    main()

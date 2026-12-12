"""Изолированный прогон консоли для анализа времени переходов."""
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory


def main():
    root = Path(__file__).resolve().parent
    with TemporaryDirectory() as folder:
        db = str(Path(folder) / 'sample.sqlite')
        command = [sys.executable, str(root / 'main.py'), '--db', db]
        messages = ['Как называется сеть?', '🦉?!', '/ticket сбой А', '/ticket жалоба Б',
                    '/ticket сеть зал', '/report', '/exit']
        subprocess.run(command, input='\n'.join(messages)+'\n', text=True,
                       stdout=subprocess.DEVNULL, check=True)
        for ticket in subprocess.check_output(command + ['--queue'], text=True).splitlines():
            close = command + ['--close', ticket.split()[0]]
            for expected in ('Закрыта.', 'Уже закрыта.'):
                if subprocess.check_output(close, text=True).strip() != expected:
                    raise RuntimeError('Ошибка закрытия заявки')
        subprocess.run([sys.executable, str(root / 'verify.py'), db], check=True)
        subprocess.run(command + ['--export', str(Path(folder) / 'sample.csv')], check=True)
        with Path('sample.csv').open('xb') as output:
            output.write((Path(folder) / 'sample.csv').read_bytes())


if __name__ == '__main__':
    main()

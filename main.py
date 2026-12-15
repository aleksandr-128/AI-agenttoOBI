import argparse
import csv
import json
import urllib.request
from pathlib import Path
from agent import FAQ, HELP, handle
from journal import connect, event


# Через Ollama подбираем номер справочного ответа для консольной версии.
def local_model(name):
    def choose(question):
        body = json.dumps({
            'model': name, 'stream': False,
            'prompt': 'Выбери номер подходящего вопроса или 0. Ответ только числом.\n'
                      + '\n'.join(f'{i}. {q}' for i, q in enumerate(FAQ, 1))
                      + '\nОбращение: ' + question,
        }).encode()
        req = urllib.request.Request('http://127.0.0.1:11434/api/generate', body,
                                     {'Content-Type': 'application/json'})
        with urllib.request.urlopen(req, timeout=4) as response:
            return int(json.load(response)['response'])
    return choose


# Параметры запуска определяют режим работы консоли и настройки базы.
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--db', default='spektr.sqlite')
    parser.add_argument('--model', help='имя установленной локальной модели Ollama')
    parser.add_argument('--queue', action='store_true')
    parser.add_argument('--close', metavar='КОД')
    parser.add_argument('--export', type=Path, metavar='CSV')
    args = parser.parse_args()
    db = connect(args.db)
    if args.queue:
        for ticket in db.execute("SELECT * FROM tickets WHERE status='в очереди'"):
            print(*ticket)
    elif args.close:
        with db:
            row = db.execute(
                "UPDATE tickets SET status='закрыта' WHERE code=? AND status='в очереди'",
                (args.close,))
            ticket = db.execute("SELECT category FROM tickets WHERE code=?", (args.close,)).fetchone()
            if row.rowcount:
                event(db, args.close, 'закрытие', ticket[0], 'закрыта')
                print('Закрыта.')
            else:
                print('Уже закрыта.' if ticket else 'Код не найден.')
    elif args.export:
        with args.export.open('w', encoding='utf-8-sig', newline='') as file:
            rows = db.execute('SELECT * FROM events ORDER BY rowid')
            writer = csv.writer(file)
            writer.writerow([c[0] for c in rows.description])
            writer.writerows(rows)
    else:
        print('Спектр · учебная IT-поддержка\n'+HELP)
        model = local_model(args.model) if args.model else None
        while True:
            try:
                message = input('> ')
            except EOFError:
                break
            if message.strip() == '/exit':
                break
            print(handle(db, message, model))
    db.close()


if __name__ == '__main__':
    main()

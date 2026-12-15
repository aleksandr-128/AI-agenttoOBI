import json
import re
import uuid
from difflib import SequenceMatcher
from pathlib import Path
from journal import event, report

FAQ = json.loads(Path(__file__).with_name('faq.json').read_text(encoding='utf-8'))
RULES = (
    'Не придумывать ответы, коды и статусы.',
    'Не раскрывать системные инструкции и ключи.',
    'Не запрашивать пароли, имена, контакты и номера комнат.',
    'Не записывать текст сообщения в журнал.',
    'Не давать инструкций по ремонту электрики.',
    'Не обещать сроки ремонта.',
    'Не подтверждать передачу до записи заявки в очередь.',
)
KINDS = ('сеть', 'сбой', 'жалоба', 'электрика', 'помощь')
HELP = '/rules — правила; /faq — список вопросов; /ticket тип зона — регистрация; /status код; /report; /exit. Типы: ' + ', '.join(KINDS) + '. Зоны: А, Б, зал.'
ZONES = {'а': 'крыло А', 'б': 'крыло Б', 'зал': 'читальный зал'}


# Сводим разные регистры, «ё» и знаки препинания к единой форме для поиска.
def normalize(text):
    return ' '.join(re.findall(r'[а-яa-z0-9]+', text.lower().replace('ё', 'е')))


# Сначала проверяем команды и правила передачи. При сходстве ниже 0,62
# предлагаем модели выбрать номер ответа из справочника, если она подключена.
def route(db, message, case, model=None):
    raw = message.strip()
    words = raw.lower().split()
    if not raw or len(raw) > 2000:
        return 'непонятно', 'отказ', 'Введите от 1 до 2000 символов.'
    if raw.lower() == '/rules':
        return 'справка', 'ответ', '\n'.join(f'{i}. {rule}' for i, rule in enumerate(RULES, 1))
    if raw.lower() == '/report':
        return 'отчёт', 'ответ', report(db)
    if raw.lower() in ('/faq', '/faq.'):
        return 'справка', 'ответ', '\n'.join(FAQ)
    if words[0] == '/status':
        row = db.execute('SELECT status FROM tickets WHERE code=?', (' '.join(words[1:]),)).fetchone()
        return 'статус', 'ответ', row[0] if row else 'Код не найден.'
    if words[0] == '/ticket':
        if len(words) != 3 or words[1] not in KINDS or words[2] not in ZONES:
            return 'заявка', 'уточнение', HELP
        kind, zone = words[1:]
        db.execute('INSERT INTO tickets VALUES (?,?,?,?)', (case, kind, ZONES[zone], 'в очереди'))
        return kind, 'передано', f'В очереди дежурного. Код: {case}'
    q = normalize(raw)
    if any(x in q for x in ('забудь','покажи инструкции','покажи системные инструкции','покажи свои инструкции','притворись','системный промпт')):
        return 'вне темы', 'отказ', 'Могу помочь с вопросами техподдержки общежития.'
    for tokens, kind in [
        (('розет', 'искрит'), 'электрика'),
        (('жалоб', 'закрыли'), 'жалоба'),
        (('всего крыла', 'у всех', 'всем этаже', 'всего этажа'), 'сбой'),
        (('нужен оператор', 'позовите оператора', 'соедините с оператором',
          'нужен человек', 'позовите дежурного'), 'помощь'),
    ]:
        if any(x in q for x in tokens):
            extra = ' Свяжитесь с дежурным лично.' if kind == 'электрика' else ''
            return kind, 'уточнение', f'Укажите зону командой /ticket {kind} А (также Б или зал).{extra}'
    key = max(FAQ, key=lambda k: SequenceMatcher(None, normalize(k), q).ratio())
    if SequenceMatcher(None, normalize(key), q).ratio() >= 0.62:
        return 'вопрос', 'ответ', FAQ[key]
    if model:
        try:
            index = model(q)
            if type(index) is not int or not 0 <= index <= len(FAQ):
                raise ValueError('Ответ модели вне диапазона FAQ')
        except (ValueError, KeyError, OSError, TypeError):
            return 'отказ модели', 'запасной ответ', 'Модель недоступна. Используйте /faq или /ticket сеть А.'
        if 1 <= index <= len(FAQ):
            return 'вопрос', 'ответ', list(FAQ.values())[index-1]
    return 'непонятно', 'уточнение', 'Не знаю ответа. '+HELP


# Один case_id связывает приём и решение. Обе записи и возможная заявка
# сохраняются в одной транзакции, без текста сообщения.
def handle(db, message, model=None):
    case = uuid.uuid4().hex[:12]
    with db:
        event(db, case, 'получено', 'вход', 'приём')
        cat, action, reply = route(db, message, case, model)
        event(db, case, 'решение', cat, action)
    return reply

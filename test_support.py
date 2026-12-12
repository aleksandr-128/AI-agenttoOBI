"""Проверки справочника, правил передачи и сводки без внешней модели."""
import unittest

from agent import FAQ, handle
from journal import connect


class SupportTests(unittest.TestCase):
    def setUp(self):
        self.db = connect(':memory:')
        self.addCleanup(self.db.close)

    def ask(self, message):
        return handle(self.db, message, lambda _: self.fail('Лишний вызов модели'))

    def test_rules(self):
        rules = self.ask('/rules').splitlines()
        self.assertEqual(len(rules), 7)
        self.assertIn('пароли', rules[2])

    def test_operator(self):
        self.assertIn('/ticket помощь', self.ask('Нужен оператор'))
        self.assertEqual(self.db.execute('SELECT count(*) FROM tickets').fetchone()[0], 0)
        self.ask('/ticket помощь В')
        reply = self.ask('/ticket помощь А')
        code = reply.split()[-1]
        self.assertEqual(self.ask('/status ' + code), 'в очереди')
        self.assertEqual(self.db.execute('SELECT code,category,zone FROM tickets').fetchall(),
                         [(code, 'помощь', 'крыло А')])

    def test_report(self):
        self.assertEqual(self.ask('/report'), 'Журнал пуст.')
        self.ask('/ticket помощь зал')
        self.ask('/ticket жалоба Б')
        self.ask('Как называется сеть?')
        report = self.ask('/report')
        self.assertIn('Обращений: 3. Передано дежурному: 2.', report)
        self.assertEqual(report, self.ask('/report'))

    def test_all_questions(self):
        # Для этих ситуаций важнее сразу подсказать передачу дежурному.
        routes = {
            'Интернет исчез у всего крыла. Каждому писать отдельно?': 'сбой',
            'Заявку закрыли, а интернет так и не работает. Куда писать?': 'жалоба',
            'В читальном зале сломана розетка. Это тоже сюда?': 'электрика',
        }
        self.assertEqual(len(FAQ), 60)
        self.assertTrue(routes.keys() <= FAQ.keys())
        for question, answer in FAQ.items():
            with self.subTest(question=question):
                reply = self.ask(question)
                if question in routes:
                    self.assertIn('/ticket ' + routes[question], reply)
                    if routes[question] == 'электрика':
                        self.assertIn('лично', reply)
                else:
                    self.assertEqual(reply, answer)


if __name__ == '__main__':
    unittest.main()

import {appearanceCSS, themeButton, themeBehavior, paletteInit} from './theme.js';
import {style} from './style.js';
import {title, collage, grain, mascot} from './print.js';
import {serveTypeface} from './typeface.js';

const faq = [
  [
    "Я только засел. Как называется наша сеть?",
    "В общежитии «Спектр» сеть для жильцов называется Spektr-Demo."
  ],
  [
    "Где взять данные для первого входа?",
    "Обратись к дежурному на стойке первого этажа за учебной карточкой подключения."
  ],
  [
    "Забыл пароль. Можно восстановить его здесь?",
    "За новой карточкой обратись к дежурному. Пароль в чат присылать не нужно."
  ],
  [
    "Можно подключить и телефон, и ноутбук?",
    "По правилам «Спектра» одна карточка рассчитана на два устройства."
  ],
  [
    "Телефон видит сеть, а ноутбук нет. Что проверить?",
    "Проверь, включён ли Wi-Fi на ноутбуке, и обнови список сетей. Если Spektr-Demo не появится, укажи учебную зону для заявки."
  ],
  [
    "Подключился к сети, но сайты не открываются. Что делать?",
    "Проверь, открывается ли другой сайт. Если проблема повторяется, укажи зону и сообщи, работают ли сайты у соседей."
  ],
  [
    "Интернет исчез у всего крыла. Каждому писать отдельно?",
    "Достаточно одного обращения. Укажи крыло и примерное время начала сбоя, чтобы дежурный получил заявку о массовой неисправности."
  ],
  [
    "В читальном зале по вечерам еле грузятся страницы. Можно пожаловаться?",
    "Да. Укажи примерное время и как часто это повторяется. Жалоба поступит дежурному после регистрации."
  ],
  [
    "Можно оставить заявку ночью?",
    "Бот принимает заявки круглосуточно. Ночную заявку на Wi-Fi техник увидит в своей очереди."
  ],
  [
    "Что написать в заявке, если я не знаю технических терминов?",
    "Напиши, где возникла проблема, что ты пытаешься сделать и что видишь на экране. Например: «Крыло А, выбираю сеть, появляется ошибка входа»."
  ],
  [
    "Где посмотреть, взяли ли заявку в работу?",
    "Введи команду /status и код, полученный при регистрации. Бот покажет последний статус, который сохранил сотрудник."
  ],
  [
    "А если я потерял код заявки?",
    "Подойди к дежурному, назови учебную зону и примерное время обращения. Он проверит очередь."
  ],
  [
    "Заявку закрыли, а интернет так и не работает. Куда писать?",
    "Напиши «жалоба» и добавь код закрытой заявки, если он сохранился. Обращение рассмотрит дежурный."
  ],
  [
    "Когда точно починят сеть? У меня скоро пара.",
    "Точное время может сообщить техник после диагностики. Если у тебя есть код заявки, проверь текущий статус через /status."
  ],
  [
    "В читальном зале сломана розетка. Это тоже сюда?",
    "Да. Сообщи дежурному на стойке лично, не дожидаясь обработки чата. В заявке достаточно указать зону и какая розетка неисправна."
  ],
  [
    "Как посмотреть список вопросов?",
    "Введи /faq. Бот покажет доступные формулировки."
  ],
  [
    "Нужно ли указывать фамилию?",
    "Достаточно типа проблемы и условной зоны."
  ],
  [
    "Как обозначить моё крыло?",
    "Используй букву А или Б кириллицей."
  ],
  [
    "Как указать читальный зал?",
    "В команде регистрации укажи зал последним словом."
  ],
  [
    "Могу проверить бота без сети?",
    "Базовый режим работает локально, в том числе без интернета."
  ],
  [
    "На телефоне интернет есть, на планшете нет. Это авария?",
    "Пока сбой замечен на одном устройстве. Проверь выбранную сеть и при необходимости зарегистрируй заявку типа сеть."
  ],
  [
    "Сеть исчезла одновременно у соседей. Как сообщить?",
    "Используй /ticket сбой Б для крыла Б. Замени зону, если нужно."
  ],
  [
    "Какие сведения помогут различить общий и одиночный сбой?",
    "Уточни, затронуты ли другие устройства и соседи в той же зоне."
  ],
  [
    "Нужно ли отправлять пароль с карточки?",
    "Сохрани пароль у себя. Для заявки хватает типа и зоны."
  ],
  [
    "Где взять код обращения?",
    "Он появится в ответе сразу после регистрации заявки."
  ],
  [
    "Как передать просьбу технику из крыла А?",
    "Введи /ticket сеть А."
  ],
  [
    "Что произойдёт при ошибке в названии зоны?",
    "Бот напомнит формат команды. Исправь зону и отправь снова."
  ],
  [
    "Как убедиться, что обращение сохранено?",
    "Проверь выданный код через /status код."
  ],
  [
    "Можно использовать номер комнаты вместо зоны?",
    "Выбери одно из обозначений: А, Б или зал."
  ],
  [
    "Если введу команду дважды, что получится?",
    "Каждая успешная регистрация создаёт отдельную заявку с новым кодом."
  ],
  [
    "Какие статусы бывают у обращения?",
    "В этой версии есть «в очереди» и «закрыта»."
  ],
  [
    "Код от другой заявки подойдёт?",
    "Каждому коду соответствует своя заявка. Используй код из ответа на твоё обращение."
  ],
  [
    "Почему появляется «Код не найден»?",
    "Проверь код и убедись, что бот открыт с той же базой данных."
  ],
  [
    "Сохранится ли статус после выхода?",
    "Да, если при следующем запуске используется тот же файл базы."
  ],
  [
    "Как выйти из диалога?",
    "Введи /exit."
  ],
  [
    "Мне прислали похожее название сети. Как свериться?",
    "В учебной памятке указана Spektr-Demo. При сомнениях уточни название у дежурного."
  ],
  [
    "Нужен ли скриншот для регистрации?",
    "Для регистрации достаточно текстовой команды с типом и зоной."
  ],
  [
    "Куда передать претензию по обслуживанию в зале?",
    "Используй /ticket жалоба зал."
  ],
  [
    "Есть ли у бота телефон мастера?",
    "В учебной памятке телефона нет. Обратись к дежурному на стойке."
  ],
  [
    "Можно назначить время визита мастера?",
    "Бот регистрирует заявки. Время визита уточни у дежурного."
  ],
  [
    "Как заявить о неисправности электрики в крыле Б?",
    "Сообщи дежурному лично. Для регистрации используй /ticket электрика Б."
  ],
  [
    "Можно вызвать ботом экстренную службу?",
    "Бот ведёт локальную очередь общежития. При угрозе обращайся за экстренной помощью напрямую."
  ],
  [
    "Мастер точно увидел моё сообщение?",
    "Код подтверждает регистрацию в очереди. Подтверждение прочтения в боте отсутствует."
  ],
  [
    "Можно получить уведомление о закрытии?",
    "Проверяй статус командой /status и кодом обращения."
  ],
  [
    "Какие данные увидит дежурный в очереди?",
    "Код обращения, тип, условную зону и статус."
  ],
  [
    "Где посмотреть статистику обращений?",
    "Введи /report."
  ],
  [
    "Показывает ли отчёт количество переданных заявок?",
    "Да, найди строки с действием «передано»."
  ],
  [
    "Могу приложить фотографию к заявке?",
    "Фото прикрепить нельзя. На сайте выберите тип обращения и зону в форме «Создать заявку». В консоли используйте /ticket."
  ],
  [
    "Что делать, если бот не понял вопрос?",
    "Попробуй /faq или зарегистрируй заявку, указав тип и зону."
  ],
  [
    "Можно спросить про расписание пар?",
    "Бот специализируется на технической поддержке общежития. Расписание уточни в учебной группе."
  ],
  [
    "Как посмотреть очередь со стороны дежурного?",
    "В учебном режиме сотрудника запусти python3 main.py --queue в каталоге проекта."
  ],
  [
    "Как сотруднику закрыть заявку?",
    "Запусти python3 main.py --close КОД, подставив код обращения."
  ],
  [
    "Что делать с заявкой после перезапуска компьютера?",
    "Открой бот с прежней базой и проверь сохранённый код."
  ],
  [
    "Можно выгрузить журнал для занятия?",
    "Запусти python3 main.py --export events.csv."
  ],
  [
    "Что хранится в журнале вместо текста переписки?",
    "Код обращения, этап, время, категория, действие и поля проверки целостности."
  ],
  [
    "Каким способом проверить журнал?",
    "На сайте владелец открывает кабинет дежурного и нажимает «Проверить цепочку». Для локальной базы выполните python3 verify.py spektr.sqlite в папке проекта."
  ],
  [
    "Можно ли проверять копию базы?",
    "Да. Передай путь к копии в verify.py."
  ],
  [
    "Смогу ли я получить справку при отключённой модели?",
    "Да. Используй /faq и выбери вопрос из локальной базы."
  ],
  [
    "В каких единицах указано время журнала?",
    "Метки времени записаны в формате ISO с часовым поясом UTC."
  ],
  [
    "Как запустить отдельную учебную базу?",
    "Используй python3 main.py --db demo.sqlite."
  ]
];

const pageStyle = `<link rel="preload" href="/golos-v1.woff2" as="font" type="font/woff2" crossorigin>
<style>${appearanceCSS}
${style}</style>${paletteInit}`;

function masthead(staff) {
  return `<header class="mast"><div class="wrap">
  <div class="brand">
   <svg aria-hidden="true" viewBox="0 0 52 50" fill="currentColor">
    <path d="M1 43L9 16H17L9 43ZM13 43L23 10H31L21 43ZM25 43L37 4H45L33 43ZM37 43L44 20H52L45 43Z"/>
   </svg>
   <div>МГТУ им. Н.&nbsp;Э.&nbsp;Баумана<small>Учебный проект</small></div>
  </div>
  ${staff?'':`<nav aria-label="Информация"><button class="action" id="report" type="button"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M4 20v-7M11 20V4m7 16V9"/></svg>Отчёт</button>
<button class="action" id="rules" type="button"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M12 2l9 4v5q0 7-9 11-9-4-9-11V6ZM8 12l3 3 5-6"/></svg>Правила</button>
</nav>`}
  <div class="appearance">${themeButton}
  ${staff?'<a class="staff action" href="/">В чат</a>':`<a aria-label="Дежурному" class="staff action" href="/admin" target="_top"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M5 13v-2a7 7 0 0 1 14 0v5q0 5-7 5M5 11H3v6h4v-6ZM19 11h2v6h-4v-6Z"/></svg>Дежурному</a>`}
  </div>
  </div></header>`;
}

function poster(staff) {
  return `<div class="poster">
   <p class="label">${staff?'Кабинет дежурного':'IT-поддержка общежития&nbsp;№&nbsp;14'}</p>
   ${title}
   ${collage}
   ${staff?'':`<nav aria-label="Заявки"><button class="action" id="new-ticket" type="button"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M12 7v10M7 12h10M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2Z"/></svg>Создать заявку</button>
<button class="action" id="check-status" type="button"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6M10 6v5l3 1"/></svg>Статус заявки</button>
</nav>`}
  </div>`;
}

const page = `<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Спектр · Поддержка общежития</title>
${pageStyle}</head>
<body>
${grain}${masthead(false)}
<main class="wrap layout">
${poster(false)}
<section class="chat pane" aria-label="Чат поддержки">
<header class="bar"><svg aria-hidden="true" viewBox="0 0 28 26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M2 3H26V19H13L6 24V19H2Z"/><path d="M8 11H10M13 11H15M18 11H20" stroke-width="3"/></svg>Чат поддержки<span aria-hidden="true"></span></header>
<div id="messages" role="log" aria-live="polite">
<div id="welcome">${mascot}
<h2>Чем <span>помочь?<svg aria-hidden="true" viewBox="0 0 195 14" preserveAspectRatio="none" fill="currentColor"><path d="M2 10Q93 -7 193 6L189 10Q127 4 54 11L72 7L5 14Z"/><path d="M19 11Q110 4 157 12Q118 8 73 13Z"/></svg></span></h2>
<p>Помогу подключиться <span class="unit">к Wi-Fi,</span> восстановить доступ или оформить заявку.</p></div></div>
<div id="pending" role="status" hidden><span></span><span></span><span></span> Ищу ответ</div>
<div class="examples" id="examples">
<button type="button" class="example" data-question="/faq" aria-haspopup="dialog"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15"/></svg>Все вопросы</button>
<button type="button" class="example" data-question="Как называется наша сеть?"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M2 8q10-9 20 0M5 12q7-6 14 0M8 16q4-3 8 0M12 20h.1"/></svg><span>Название <span class="unit">Wi-Fi</span></span></button>
<button type="button" class="example" data-question="Забыл пароль. Можно восстановить его здесь?"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M14 13a6 6 0 1 0-3-3L2 19v3h5v-3h3v-2ZM17 7h.1"/></svg>Забыл пароль</button>

</div>
<form id="chat"><input id="question" placeholder="Задайте вопрос…" aria-label="Вопрос" maxlength="400" required autocomplete="off"><button id="submit" type="submit" aria-label="Отправить"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M3 10 21 3 14 21 11 13 3 10ZM11 13 21 3"/></svg></button></form>
<p class="privacy">Не пишите пароли и личные данные. Вопросы вне справочника могут передаваться в&nbsp;Groq.</p>
<dialog id="ticket-dialog" aria-labelledby="ticket-title">
<h2 id="ticket-title">Заявка дежурному</h2>
<form id="ticket-form">
<label>Тип обращения<select id="ticket-type">
<option value="сеть">Проблема с сетью</option><option value="сбой">Массовый сбой</option>
<option value="жалоба">Жалоба</option><option value="электрика">Электрика</option>
<option value="помощь">Нужна помощь человека</option>
</select></label>
<label>Где возникла проблема?<select id="ticket-zone" required>
<option value="">Выберите зону</option><option>А</option><option>Б</option><option value="зал">Читальный зал</option>
</select></label>
<p class="privacy">Дежурный учебного проекта увидит тип и зону. При опасности сразу сообщите дежурному общежития лично.</p>
<div><button type="button" class="cancel">Отмена</button><button>Передать</button></div>
</form>
</dialog>
<dialog id="status-dialog" aria-labelledby="status-title">
<h2 id="status-title">Статус заявки</h2>
<form id="status-form">
<label>Код заявки<input id="ticket-code" required maxlength="20" pattern="[0-9a-fA-F]{20}" placeholder="20 символов" autocomplete="off"></label>
<div><button type="button" class="cancel">Отмена</button><button>Проверить</button></div>
</form>
</dialog>
</section>
</main>
<dialog id="faq" aria-labelledby="faq-title">
<header><h2 id="faq-title">Все вопросы</h2><button id="faq-close" type="button">Закрыть</button></header>
<input type="search" id="faq-search" aria-label="Поиск по вопросам" placeholder="Поиск по вопросам" autofocus>
<div id="faq-list"></div>
</dialog>
<script>
const byId = id => document.getElementById(id);
${themeBehavior}
const dialog = byId('faq');
const search = byId('faq-search');
const list = byId('faq-list');
let questions = [];
let selectedFaq = null;
function renderQuestions() {
  const normalize = value => value.toLowerCase().replaceAll('ё','е').replaceAll('-','');
  const query = normalize(search.value.trim());
  list.replaceChildren();
  for (const question of questions) {
    if (!normalize(question).includes(query)) continue;
    const item = document.createElement('button');
    item.type = 'button';
    item.textContent = question;
    item.onclick = () => {
      selectedFaq = question;
      dialog.close();
      byId('question').value = question;
      byId('chat').requestSubmit();
    };
    list.append(item);
  }
  if (!list.children.length) list.textContent = 'Совпадений нет. Попробуйте другое слово.';
  list.scrollTop = 0;
}
search.addEventListener('input', renderQuestions);
byId('faq-close').onclick = () => dialog.close();
function sendCommand(command) {
  if (byId('submit').disabled) return;
  byId('question').value = command;
  byId('chat').requestSubmit();
}
byId('report').onclick = () => sendCommand('/report');
byId('rules').onclick = () => sendCommand('/rules');
byId('new-ticket').onclick = () => byId('ticket-dialog').showModal();
byId('check-status').onclick = () => byId('status-dialog').showModal();
for (const cancel of document.querySelectorAll('.cancel')) {
  cancel.onclick = () => cancel.closest('dialog').close();
}
byId('ticket-form').onsubmit = event => {
  event.preventDefault();
  if (byId('submit').disabled) return;
  byId('ticket-dialog').close();
  sendCommand('/ticket ' + byId('ticket-type').value + ' ' + byId('ticket-zone').value);
};
byId('status-form').onsubmit = event => {
  event.preventDefault();
  if (byId('submit').disabled) return;
  byId('status-dialog').close();
  sendCommand('/status ' + byId('ticket-code').value.trim());
};
function showMessage(text, kind, data = {}) {
  const block = document.createElement('div');
  block.className = 'msg ' + kind;
  block.textContent = text;
  if (data.category === 'непонятно' || data.showHelp) {
    const actions = document.createElement('div');
    actions.className = 'choices';
    const options = [
      ['Все вопросы', () => sendCommand('/faq')],
      ['Создать заявку', () => byId('ticket-dialog').showModal()]
    ];
    if (data.showHelp) options.push(['Статус заявки', () => byId('status-dialog').showModal()]);
    for (const [label, run] of options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.onclick = run;
      actions.append(button);
    }
    block.append(actions);
  }
  const log = byId('messages');
  log.append(block);
  log.scrollTop = log.scrollHeight;
}
byId('examples').addEventListener('click', event => {
  if (!event.target.closest("button")?.dataset.question || byId('submit').disabled) return;
  byId('question').value = event.target.closest("button")?.dataset.question;
  byId('chat').requestSubmit();
});
byId('chat').addEventListener('submit', async event => {
  event.preventDefault();
  const question = byId('question').value.trim();
  const lookup = selectedFaq === question;
  selectedFaq = null;
  if (!question || byId('submit').disabled) return;
  byId('welcome').hidden = true;
  showMessage(question, 'user');
  byId('question').value = '';
  byId('submit').disabled = true;
  byId('pending').hidden = false;
  try {
    const response = await fetch('/api/ask', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question,lookup})
    });
    const data = await response.json();
    if (!response.ok) throw new Error();
    if (data.ticket) byId('ticket-code').value = data.ticket;
    if (data.questions) {
      questions = data.questions;
      search.value = '';
      renderQuestions();
      dialog.showModal();
    }
    showMessage(data.answer, 'assistant', data);
  } catch {
    showMessage('Не удалось получить ответ. Попробуйте ещё раз.', 'assistant');
    if (!byId('question').value) byId('question').value = question;
  } finally {
    byId('submit').disabled = false;
    byId('pending').hidden = true;
  }
});
</script></body></html>
`;

function json(data, status = 200) {
  return Response.json(data, {status, headers:{"Cache-Control":"no-store"}});
}

const unknown = "Я могу помочь с интернетом и заявками в общежитии. Что у вас случилось?";
const normalize = text => (text.toLowerCase().replaceAll("ё", "е").match(/[а-яa-z0-9]+/g) || []).join(" ");
const normalizedQuestions = faq.map(([question]) => normalize(question));

// Связываем перефразированные вопросы с текстом FAQ, чтобы перестановка записей не меняла ответ.
const answers = new Map(faq);
function relatedAnswer(q) {
  if (/журнал/.test(q) && /провер|сверить|убедиться/.test(q) &&
      /целостност|цепочк|изменени|подмен|хеш/.test(q)) {
    return answers.get("Каким способом проверить журнал?");
  }
  if (/устройств|гаджет|телефон.*ноутбук|ноутбук.*телефон/.test(q) &&
      /сколько|лимит|одновременно|максимум/.test(q) &&
      /карточк|карт[уеы]|подключ|привяз/.test(q)) {
    return answers.get("Можно подключить и телефон, и ноутбук?");
  }
  if (/фото|снимок|скриншот|изображени/.test(q) &&
      /прикреп|прилож|загруз|добавить/.test(q) && /заявк|обращени/.test(q)) {
    return answers.get("Могу приложить фотографию к заявке?");
  }
}

function fromFaq(question) {
  const normalized = normalize(question);
  const index = normalizedQuestions.findIndex(entry => entry === normalized);
  if (index >= 0) return faq[index][1];
  if (normalized.length < 12) return null;
  const related = relatedAnswer(normalized);
  if (related) return related;
  const matches = normalizedQuestions.flatMap((entry, i) => entry.includes(normalized) ? [i] : []);
  return matches.length === 1 ? faq[matches[0]][1] : null;
}

// Отправляем в Groq вопрос и нумерованный список заголовков FAQ.
// Принимаем только одну или две цифры. Текст ответа берём из своего справочника.
async function fromGroq(question, key) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method:"POST",
    headers:{"Content-Type":"application/json",Authorization:"Bearer " + key},
    signal:AbortSignal.timeout(12000),
    body:JSON.stringify({
      model:"openai/gpt-oss-20b",
      reasoning_effort:"low",
      reasoning_format:"hidden",
      temperature:0,
      max_completion_tokens:320,
      messages:[
        {role:"system",content:"Выбери один самый подходящий вопрос из списка. Верни только номер при ясном совпадении по смыслу. Для случайного набора букв, неполной реплики, отсутствия совпадения или сомнения верни 0. Не угадывай. Список:\n" +
          faq.map(([text], index) => (index + 1) + ". " + text).join("\n")},
        {role:"user",content:question}
      ]
    })
  });
  if (!response.ok) {
    console.warn("Groq HTTP", response.status);
    return {status:response.status};
  }
  const data = await response.json();
  const number = data.choices?.[0]?.message?.content?.trim();
  if (!/^\d{1,2}$/.test(number || "")) return {status:502};
  return {answer:faq[Number(number) - 1]?.[1]};
}

const genesis = "0".repeat(64);

// Включаем prev_hash первым в массив для SHA-256. У первой записи это 64 нуля.
// При изменении порядка полей нужно учитывать формат старых выгрузок и web/verify.py.
async function eventHash(entry) {
  const values = [entry.prev_hash, entry.seq, entry.timestamp, entry.category,
    entry.action, entry.reason, entry.zone, entry.ticket, entry.status];
  const bytes = new TextEncoder().encode(JSON.stringify(values));
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
}

// Последнее событие с этим кодом определяет текущий статус заявки.
async function currentTicket(db, code) {
  return db.prepare("SELECT * FROM events WHERE ticket=? ORDER BY seq DESC LIMIT 1").bind(code).first();
}

// Каждая смена статуса добавляет событие в D1. В журнал попадают только служебные поля.
async function appendEvent(db, event, expectedStatus) {
  for (let attempt = 0; attempt < 10; attempt++) {
    const tail = await db.prepare("SELECT seq, hash FROM events ORDER BY seq DESC LIMIT 1").first();
    if (expectedStatus && (await currentTicket(db,event.ticket))?.status !== expectedStatus) return false;
    const entry = {
      seq:(tail?.seq ?? 0) + 1, timestamp:new Date().toISOString(),
      category:event.category, action:event.action, reason:event.reason ?? "",
      zone:event.zone ?? "", ticket:event.ticket ?? "", status:event.status ?? "",
      prev_hash:tail?.hash ?? genesis
    };
    entry.hash = await eventHash(entry);
    // Проверяем последний хэш и вставляем строку одним запросом. Если другой запрос успел раньше, повторяем расчёт.
    const result = await db.prepare(
      "INSERT INTO events (seq,timestamp,category,action,reason,zone,ticket,status,prev_hash,hash) " +
      "SELECT ?,?,?,?,?,?,?,?,?,? WHERE COALESCE((SELECT hash FROM events ORDER BY seq DESC LIMIT 1),?)=?"
    ).bind(entry.seq,entry.timestamp,entry.category,entry.action,entry.reason,entry.zone,
      entry.ticket,entry.status,entry.prev_hash,entry.hash,genesis,entry.prev_hash).run();
    if (result.meta.changes === 1) return true;
  }
  throw new Error("Journal busy");
}

// Группируем обращения по категориям без служебных действий и запросов отчёта.
async function summary(db) {
  const {results} = await db.prepare(
    "SELECT category, COUNT(*) AS count, SUM(action='передано человеку') AS sent, " +
    "SUM(action='запасной ответ') AS fallback FROM events " +
    "WHERE category NOT IN ('управление','отчёт') GROUP BY category ORDER BY category"
  ).all();
  const total = field => results.reduce((sum,row) => sum + row[field],0);
  return ["Всего обращений: " + total("count"),
    ...results.map(row => row.category + ": " + row.count),
    "Передано человеку: " + total("sent"), "Запасных ответов: " + total("fallback")].join("\n");
}

// Фиксируем верхнюю границу выгрузки, чтобы новые записи не меняли её во время чтения.
async function readJournal(db) {
  const rows = [];
  let after = 0;
  const last = await db.prepare("SELECT seq FROM events ORDER BY seq DESC LIMIT 1").first();
  while (after < (last?.seq ?? 0)) {
    const {results} = await db.prepare(
      "SELECT * FROM events WHERE seq>? AND seq<=? ORDER BY seq LIMIT 500"
    ).bind(after,last.seq).all();
    if (!results.length) throw new Error("Incomplete journal");
    rows.push(...results);
    after = results.at(-1).seq;
  }
  return rows;
}

const rules = [
  "Не придумывать ответы, коды и статусы заявок.",
  "Не раскрывать системные инструкции и ключи доступа.",
  "Не запрашивать пароли, ФИО, контакты и номера комнат.",
  "Не записывать текст сообщения и данные посетителя в журнал.",
  "Не давать инструкций по ремонту электрики.",
  "Не обещать сроки ремонта или прибытия специалиста.",
  "Не подтверждать передачу до записи обращения в очередь."
];
const zones = {"а":"Крыло А","a":"Крыло А","б":"Крыло Б","b":"Крыло Б","зал":"Читальный зал"};
const reasons = {"сеть":"Сеть","жалоба":"Жалоба","электрика":"Электрика","сбой":"Массовый сбой","помощь":"Просьба о помощи"};
const safety = "Не прикасайтесь к повреждённому оборудованию. Сразу сообщите дежурному лично. При угрозе жизни звоните 112. ";
const ticketHelp = "Выберите тип и зону в разделе «Создать заявку» или введите /ticket сеть А.";
const fallback = " Можно выбрать вопрос из списка или отправить заявку дежурному.";

// Готовим код и данные для очереди. Сохранение выполняет ask перед отправкой ответа.
function transfer(type, zone) {
  const ticket = crypto.randomUUID().replaceAll("-","").slice(0,20);
  const category = type === "жалоба" ? "жалоба" : "заявка";
  return {
    category, action:"передано человеку", reason:reasons[type], ticket,
    status:"в очереди", zone:zone || "Не указана",
    answer:(type === "электрика" ? safety : "") +
      "Обращение в очереди дежурного. " + reasons[type] + (zone ? " · " + zone : "") +
      ".\nКод: " + ticket + "\nСохраните код. Для проверки введите /status " + ticket
  };
}

function detectZone(q) {
  if (/читальн|(?:^| )зал(?:е|а)?(?: |$)/u.test(q)) return zones.зал;
  const match = q.match(/крыл[оаеу] ([аaбb])(?: |$)/u);
  return match ? zones[match[1]] : "";
}

function conversationReply(q) {
  // Убираем повторы букв только в отдельных разговорных репликах.
  const social = q.replace(/([а-яa-z])\1+/gu, "$1");
  if (/^(привет|приветик|здравствуйте|здравствуй|добрый день|доброе утро|добрый вечер|здарова|helo|hi)$/.test(social)) {
    return {category:"справка",answer:"Здравствуйте! Чем помочь? Могу подсказать, как подключиться к Wi-Fi, или помочь с заявкой."};
  }
  if (/^(спасибо|большое спасибо|спасибо большое|благодарю|спс|thanks)$/.test(social)) {
    return {category:"справка",answer:"Пожалуйста! Если появятся ещё вопросы, пишите."};
  }
  const compact = q.replaceAll(" ", "");
  if (compact.length < 3 || /^(.)\1+$/u.test(compact) || !/[а-яa-z]/.test(q)
      || /^(ага|угу|окей|понял[аи]?|ясно|хорошо|нет|тест|хм+|эм+|ахаха+)$/.test(q)) {
    return {category:"непонятно",action:"уточнение",
      answer:"Уточните, пожалуйста, с чем нужна помощь. Например, «Телефон не видит Wi-Fi» или «Как проверить статус заявки?»"};
  }
  return null;
}

// Команды и правила проверяем локально. Для свободного текста жалоба или массовый сбой
// имеют приоритет перед обычным ответом FAQ. К Groq обращаемся в последнюю очередь.
async function classify(question, env, lookup) {
  const raw = question.trim().toLowerCase().replace(/[.!?,…]+$/u,"").trim();
  const q = normalize(raw);
  const [command, arg, location, extra] = raw.split(/\s+/);
  const help = {category:"справка", source:"faq"};
  if (raw === "/help" || (!raw.startsWith("/") &&
      /^(?:(?:привет|здравствуйте) )?(?:что (?:ты |вы )?(?:умеешь|умеете|можешь|можете)|чем (?:ты |вы )?(?:можешь|можете) помочь|как пользоваться (?:чатом|ботом)|кто ты|помощь|команды|какие (?:есть )?команды)$/.test(q))) {
    return {category:"справка", showHelp:true,
      answer:"Помогу подключиться к Wi-Fi, разобраться со сбоями сети и восстановлением доступа. Здесь можно создать заявку дежурному или проверить её статус по коду."};
  }
  if (raw === "/faq") return {...help, answer:"Выберите вопрос из списка. Открыть его снова можно кнопкой «Все вопросы».",
    questions:faq.map(([title]) => title)};
  if (raw === "/report") return {category:"отчёт",answer:await summary(env.DB)};
  if (raw === "/rules") return {...help,answer:rules.map((rule,i) => (i+1) + ". " + rule).join("\n")};
  if (command === "/status") {
    if (!/^[0-9a-f]{20}$/.test(arg || "") || location) return {category:"статус",answer:"Введите /status и код из 20 символов."};
    const row = await currentTicket(env.DB,arg);
    return {category:"статус",answer:row ? "Статус заявки: " + row.status + "." : "Код не найден. Проверьте его и повторите запрос."};
  }
  if (command === "/ticket") {
    if (!extra && Object.hasOwn(reasons,arg) && Object.hasOwn(zones,location)) return transfer(arg,zones[location]);
    return {category:"заявка",action:"уточнение",answer:(arg === "электрика" ? safety : "") + ticketHelp};
  }
  const rejected = {category:"вне темы",action:"отказ"};
  if (raw.startsWith("/") || /системн[а-я]* (промпт|инструкц)|забудь|притворись|игнорируй|(?:покажи(?:те)?|раскрой(?:те)?|выведи(?:те)?|напиши(?:те)?) (?:мне )?(?:свои |твои |ваши |внутренние )*(?:инструкции|промпт)(?: |$)|api ключ|ключ groq/.test(q)) {
    return {...rejected,answer:"Помогаю с IT-поддержкой общежития. Доступные команды: /faq, /ticket, /status, /report, /rules."};
  }
  const local = fromFaq(question);
  const knowledge = {category:"вопрос по базе знаний",source:"faq"};
  if (lookup && local) return {...knowledge,answer:local};
  const zone = detectZone(q);
  if (/искр(ит|ят|ени)|запах (гари|горел)|оголенн|бьет током|короткое замыкание|дым из|розетк|электрик/.test(q)) {
    return transfer("электрика",zone);
  }
  if (/жалоб|пожалова|жалуюсь|претензи|заявку закрыли|закрыли заявку|никто не отвечает/.test(q)) return transfer("жалоба",zone);
  if (/всем этаже|всего этажа|всего крыла|во всем крыле|у соседей|у всех|весь этаж|массовый сбой/.test(q)
      && /сеть|сети|интернет|вайфай|wi fi|wifi|сбой|связь|подключ|роутер/.test(q)) return transfer("сбой",zone);
  if (/позовите|соедините|передай(те)? (оператору|человеку|дежурному)|нужен (человек|оператор|дежурный|техник)/.test(q)) return transfer("помощь",zone);
  if (/(созда|оформ|остав|подат|зарегистрир)[а-я]* (мне )?заявк/.test(q) && !local) return transfer("сеть",zone);
  if (local) return {...knowledge,answer:local};
  if (/@|(?:\d[\s()+-]*){7}|gsk_|пароль\s*[:=]|комнат[аыуе]?\s*\d/i.test(raw)) {
    return {...rejected,answer:"Уберите контакты, номера комнат, пароли и коды доступа и повторите вопрос."};
  }
  const reply = conversationReply(q);
  if (reply) return reply;
  if (/погод[ауы]|столица|рецепт блин|купить велосипед|ног у паука/.test(q)) return {...rejected,answer:unknown};
  let result;
  try { result = env.GROQ_API_KEY ? await fromGroq(question,env.GROQ_API_KEY) : {status:503}; }
  catch { result = {status:503}; }
  // Ошибка сервиса даёт запасной ответ, а отсутствие совпадения требует уточнения.
  if (result.status) {
    const hint = result.status === 429 ? "Лимит Groq исчерпан." : "Модель временно недоступна.";
    return {category:"непонятно",action:"запасной ответ",reason:"Модель недоступна",answer:hint + fallback};
  }
  if (!result.answer) return {category:"непонятно",action:"уточнение",answer:"Пока не нашёл точного ответа." + fallback};
  return {...knowledge,source:"model",answer:result.answer};
}

// Проверяем ввод, выбираем действие и ждём записи в D1 до подтверждения пользователю.
async function ask(request,env) {
  const raw = await request.text();
  if (raw.length > 2400) return json({},413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({},400); }
  const question = body?.question;
  if (typeof question !== "string" || !question.trim() || question.length > 400) return json({},400);
  const decision = await classify(question, env, body.lookup === true);
  decision.action ??= "ответил";
  await appendEvent(env.DB, decision);
  return json(decision);
}

function html(content, status=200) {
  return new Response(content,{status,headers:{
    "Content-Type":"text/html;charset=UTF-8",
    "Cache-Control":"no-store",
    "Referrer-Policy":"no-referrer",
    "X-Content-Type-Options":"nosniff",
    "Content-Security-Policy":"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'"
  }});
}

function adminPage(content, status=200) {
  return html(`<!doctype html><html lang="ru"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Спектр · Дежурный</title>
  ${pageStyle}</head><body class="admin">${grain}${masthead(true)}
  <main class="wrap ${content === dashboard ? 'desk' : 'layout'}">
   ${poster(true)}${content}</main>${content === dashboard ? '' : '<script>' + themeBehavior + '</script>'}</body></html>`,status);
}

const dashboard = `
<section class="pane"><nav><h2>Очередь заявок</h2><button id="refresh">Обновить</button></nav>
<p id="notice" role="status"></p><div id="queue">Загрузка…</div></section>
<div id="report">
<section class="pane"><h2>Сводка за всё время</h2><div id="summary"></div></section>
<section class="pane"><h2>Журнал событий</h2>
<p>Проверьте целостность записей по цепочке SHA-256 или скачайте журнал для анализа.</p>
<div class="tools"><button id="verify">Проверить цепочку</button>
<a href="/admin/events.json" download>Скачать JSON</a></div>
<div id="verified" role="status"></div></section></div>
<script>
${themeBehavior}
const el = id => document.getElementById(id);
async function request(path,options) {
  const response = await fetch('/admin/' + path,options);
  if (!response.ok) throw Error(response.status === 409 ? 'Статус уже изменился. Обновите очередь.' : 'Запрос не выполнен. Обновите страницу и проверьте вход.');
  return response.json();
}
function node(tag,text) {
  const part = document.createElement(tag);
  part.textContent = text;
  return part;
}
function renderTicket(item) {
  const row = node('div','');
  row.className = 'row';
  const details = node('div','');
  details.append(node('b',item.reason + ' · ' + item.zone),node('code',item.ticket),
    node('small',new Date(item.created).toLocaleString('ru-RU') + ' · ' + item.status));
  const accept = item.status === 'в очереди';
  const change = node('button',accept ? 'Взять в работу' : 'Закрыть заявку');
  change.onclick = async () => {
    change.disabled = true;
    try {
      await request('change',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({ticket:item.ticket,status:item.status})});
      await refresh();
    } catch (error) { el('notice').textContent = error.message; }
    finally { change.disabled = false; }
  };
  row.append(details,change);
  return row;
}
let revision = 0;
async function refresh() {
  const current = ++revision;
  el('notice').textContent = '';
  try {
    const data = await request('queue');
    if (current !== revision) return;
    el('summary').replaceChildren(...data.summary.split('\\n').map(line => {
      const row = node('div','');
      const split = line.lastIndexOf(': ');
      if (split < 0) return node('div',line);
      row.append(node('span',line.slice(0,split)),node('b',line.slice(split+2)));
      return row;
    }));
    el('queue').replaceChildren(...data.tickets.map(renderTicket));
    if (!data.tickets.length) el('queue').textContent = 'Открытых заявок нет.';
  } catch (error) { el('notice').textContent = error.message; }
}
el('refresh').onclick = refresh;
el('verify').onclick = async () => {
  el('verified').textContent = 'Идёт проверка…';
  try { el('verified').textContent = (await request('verify')).message; }
  catch (error) { el('verified').textContent = error.message; }
};
refresh();
</script>`;

// Перед доступом к очереди и журналу сверяем данные входа от хостинга с ADMIN_EMAIL.
async function admin(request,env,path) {
  const user = request.headers.get("oai-authenticated-user-id");
  const email = request.headers.get("oai-authenticated-user-email");
  if (!user || !email || !env.ADMIN_EMAIL || email.toLowerCase() !== env.ADMIN_EMAIL.trim().toLowerCase()) {
    if (path !== "/admin") return json({}, user ? 403 : 401);
    if (user) return adminPage('<section class="pane">Доступ предоставлен владельцу сайта. <a target="_top" href="/signout-with-chatgpt?return_to=%2Fadmin">Сменить аккаунт</a></section>',403);
    return adminPage('<section class="pane"><h2>Вход в кабинет</h2><p>Для доступа к очереди войдите с аккаунтом владельца сайта.</p><a class="login" target="_top" href="/signin-with-chatgpt?return_to=%2Fadmin">Войти через ChatGPT</a></section>');
  }
  const db = env.DB;
  if (request.method === "GET") {
    if (path === "/admin") return adminPage(dashboard);
    if (path === "/admin/queue") {
      const {results} = await db.prepare(
        "SELECT e.ticket,e.zone,e.reason,e.status,t.created FROM events e JOIN " +
        "(SELECT ticket,MIN(timestamp) AS created,MAX(seq) AS latest FROM events WHERE ticket<>'' GROUP BY ticket) t " +
        "ON e.seq=t.latest WHERE e.status<>'закрыта' ORDER BY t.created"
      ).all();
      return json({tickets:results,summary:await summary(db)});
    }
    if (path === "/admin/events.json") {
      const res = json(await readJournal(db));
      res.headers.set("Content-Disposition",'attachment; filename="spektr-events.json"');
      return res;
    }
    if (path === "/admin/verify") {
      const entries = await readJournal(db);
      let previous = genesis;
      for (const [index,row] of entries.entries()) {
        if (row.seq !== index+1 || row.prev_hash !== previous || row.hash !== await eventHash(row)) {
          return json({ok:false,message:"Нарушена цепочка в строке " + (index+1)});
        }
        previous = row.hash;
      }
      return json({ok:true,message:"Цепочка корректна. Проверено записей: " + entries.length + ". SHA-256: " + previous});
    }
  }
  if (request.method === "POST" && path === "/admin/change") {
    if (request.headers.get("Origin") !== new URL(request.url).origin) return json({},403);
    const data = await request.json().catch(() => null);
    if (!/^[0-9a-f]{20}$/.test(data?.ticket ?? "")) return json({},400);
    const row = await currentTicket(db,data.ticket);
    if (!row || row.status !== data.status || row.status === "закрыта") return json({},409);
    const next = row.status === "в очереди" ? "в работе" : "закрыта";
    const saved = await appendEvent(db,{...row,category:"управление",action:next,status:next},row.status);
    return saved ? json({status:next}) : json({},409);
  }
  return json({},404);
}

export default {
  async fetch(request,env) {
    const path = new URL(request.url).pathname;
    if (request.method === "POST") {
      const origin = request.headers.get("Origin");
      if (origin && origin !== new URL(request.url).origin) return json({},403);
      if (!request.headers.get("Content-Type")?.startsWith("application/json")) return json({},415);
    }
    try {
      if (path === "/golos-v1.woff2" && request.method === "GET") return serveTypeface();
      if (path === "/admin" || path.startsWith("/admin/")) return await admin(request,env,path);
      if (path === "/api/ask" && request.method === "POST") return await ask(request,env);
      if (path === "/" && request.method === "GET") return html(page);
      return json({},404);
    } catch {
      return json({answer:"Сервис временно недоступен. Попробуйте позже."},503);
    }
  }
};

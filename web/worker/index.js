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
    "Консольная версия принимает текстовые команды."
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
    "Запусти python3 verify.py spektr.sqlite в папке проекта."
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

const page = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Спектр · IT-поддержка</title>
<style>
:root{color-scheme:light;--ink:#15292e;--muted:#4a6369;--line:#cbd9d9;--teal:#08685e;--canvas:#edf5f3;--paper:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--canvas);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
main{width:min(100% - 32px,780px);margin:clamp(20px,7vw,72px) auto}
header{display:flex;align-items:center;gap:14px;margin-bottom:24px}.symbol{display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:var(--teal);color:white;font-size:26px;font-weight:750}
h1{font-size:clamp(28px,6vw,40px);line-height:1.04;letter-spacing:-.05em;margin:0}header p{margin:4px 0 0;color:var(--muted)}
section,details{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:clamp(15px,4vw,25px)}
details{margin-top:14px}summary{cursor:pointer;font-weight:650}summary small{color:var(--muted);font-weight:500;float:right}
#messages{min-height:180px;max-height:55vh;overflow:auto;display:flex;flex-direction:column;gap:12px;padding:1px 3px 8px;overflow-wrap:anywhere}
.msg{max-width:90%;background:#edf5f3;border-radius:14px 14px 14px 4px;padding:12px 15px;align-self:flex-start;white-space:pre-wrap}
.msg.user{background:#dcebed;align-self:flex-end;border-radius:14px 14px 4px 14px}
.msg small{display:block;color:var(--muted);font-size:14px;margin-top:3px}
#examples{display:flex;flex-wrap:wrap;gap:7px;margin:9px 0 15px}
button,input{font:inherit}button{cursor:pointer;border:0;border-radius:10px;padding:10px 14px;background:var(--teal);color:#fff;font-weight:650}
button:disabled{opacity:.55;cursor:wait}.example{border:1px solid var(--line);background:#fff;color:var(--teal);font-size:14px;text-align:left;padding:7px 10px}
button.secondary{color:var(--teal);background:#edf5f3}
form{display:flex;flex-wrap:wrap;gap:8px}input{flex:1;min-width:0;width:180px;border:1px solid var(--line);border-radius:10px;padding:10px 12px;color:var(--ink);background:#fff}
:focus-visible{outline:2px solid #09645f;outline-offset:3px}.hint{margin:12px 0;color:var(--muted);font-size:14px}a{color:var(--teal)}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}[hidden]{display:none}
</style></head>
<body><main><header><span class="symbol" aria-hidden="true">С</span><div><h1>Спектр</h1><p>IT-поддержка общежития</p></div></header>
<section aria-label="Чат со справочником">
<div id="messages" role="log" aria-live="polite"><div class="msg">Спросите про Wi-Fi, подключение или заявки в общежитии.</div></div>
<div id="examples" aria-label="Примеры вопросов"><button type="button" class="example">Как называется наша сеть?</button><button type="button" class="example">Мобильник видит точку доступа, а лэптоп её не находит</button></div>
<form id="chat"><label for="question" class="sr">Вопрос</label><input id="question" placeholder="Напишите вопрос" maxlength="400" required><button id="submit" type="submit">Отправить</button></form></section>
<details id="settings"><summary>Подключить модель Groq <small id="mode">Без ключа</small></summary>
<p class="hint">Создайте ключ в <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer">Groq Console</a>. Пока вкладка открыта, ключ используется для запросов к Groq. При перезагрузке сайта нужно ввести его снова.</p>
<form id="key-form"><label class="sr" for="key">Ключ Groq</label><input id="key" type="password" placeholder="Ключ gsk_…" autocomplete="off" spellcheck="false" maxlength="256" required><button type="submit">Подключить</button><button id="disconnect" class="secondary" type="button" hidden>Отключить</button></form>
<p class="hint" id="key-status" role="status">Справочник доступен без ключа.</p>
</details></main>
<script>
const byId = id => document.getElementById(id);
let apiKey = '';
function showMessage(text, kind, source) {
  const block = document.createElement('div');
  block.className = 'msg ' + kind;
  block.textContent = text;
  if (source) {
    const label = document.createElement('small');
    label.textContent = source;
    block.append(label);
  }
  byId('messages').append(block);
  block.scrollIntoView({block:'nearest'});
}
byId('key-form').addEventListener('submit', event => {
  event.preventDefault();
  const candidate = byId('key').value.trim();
  if (!/^gsk_[a-zA-Z0-9_-]+$/.test(candidate)) {
    byId('key-status').textContent = 'Проверьте ключ Groq. Он начинается с gsk_.';
    return;
  }
  apiKey = candidate;
  byId('key').value = '';
  byId('disconnect').hidden = false;
  byId('mode').textContent = 'Ключ введён';
  byId('key-status').textContent = 'Задайте вопрос, чтобы проверить подключение.';
});
byId('disconnect').addEventListener('click', () => {
  apiKey = '';
  byId('disconnect').hidden = true;
  byId('mode').textContent = 'Без ключа';
  byId('key-status').textContent = 'Справочник доступен без ключа.';
});
byId('examples').addEventListener('click', event => {
  if (!event.target.matches('button')) return;
  byId('question').value = event.target.textContent;
  byId('chat').requestSubmit();
});
byId('chat').addEventListener('submit', async event => {
  event.preventDefault();
  const question = byId('question').value.trim();
  if (!question || byId('submit').disabled) return;
  showMessage(question, 'user');
  byId('question').value = '';
  byId('submit').disabled = true;
  byId('submit').textContent = 'Ждём ответ…';
  try {
    const response = await fetch('/api/ask', {
      method:'POST',
      headers:{'Content-Type':'application/json', ...(apiKey ? {'X-Spektr-Key':apiKey} : {})},
      body:JSON.stringify({question})
    });
    const data = await response.json();
    if (!response.ok) throw new Error();
    if (data.source === 'model' && apiKey) {
      byId('mode').textContent = 'Модель отвечает';
      byId('key-status').textContent = 'Модель подключена.';
    }
    showMessage(data.answer, 'assistant', data.source === 'model' ? 'Ответ из справочника · подобран моделью' : data.source === 'faq' ? 'Ответ из справочника' : '');
  } catch {
    showMessage('Не удалось получить ответ. Попробуйте отправить вопрос ещё раз.', 'assistant');
  } finally {
    byId('submit').disabled = false;
    byId('submit').textContent = 'Отправить';
    byId('question').focus({preventScroll:true});
  }
});
</script></body></html>`;

function json(data, status = 200) {
  return Response.json(data, {status, headers:{"Cache-Control":"no-store"}});
}

const unknown = "Подходящего ответа в справочнике нет. Попробуйте переформулировать вопрос.";
const normalize = text => (text.toLowerCase().replaceAll("ё", "е").match(/[а-яa-z0-9]+/g) || []).join(" ");
const normalizedQuestions = faq.map(([question]) => normalize(question));

function fromFaq(question) {
  const normalized = normalize(question);
  const index = normalizedQuestions.findIndex(entry => entry === normalized);
  if (index >= 0) return faq[index][1];
  if (normalized.length < 12) return null;
  const matches = normalizedQuestions.flatMap((entry, i) => entry.includes(normalized) ? [i] : []);
  return matches.length === 1 ? faq[matches[0]][1] : null;
}

async function fromGroq(question, key) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method:"POST",
    headers:{"Content-Type":"application/json",Authorization:"Bearer " + key},
    signal:AbortSignal.timeout(12000),
    body:JSON.stringify({
      model:"llama-3.1-8b-instant",
      temperature:0,
      max_completion_tokens:10,
      messages:[
        {role:"system",content:"Выбери один самый подходящий вопрос из списка. Верни только его номер или 0, если подходящего нет. Список:\n" +
          faq.map(([text], index) => (index + 1) + ". " + text).join("\n")},
        {role:"user",content:question}
      ]
    })
  });
  if (!response.ok) return {status:response.status};
  const data = await response.json();
  const number = data.choices?.[0]?.message?.content?.trim();
  if (!/^\d{1,2}$/.test(number || "")) return {status:502};
  return {answer:faq[Number(number) - 1]?.[1]};
}

async function ask(request, env) {
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({}, 403);
  if (!request.headers.get("Content-Type")?.startsWith("application/json")) return json({}, 415);
  const raw = await request.text();
  if (raw.length > 2400) return json({}, 413);
  let question;
  try { question = JSON.parse(raw)?.question; } catch { return json({}, 400); }
  if (typeof question !== "string" || !question.trim() || question.length > 400) return json({}, 400);

  const local = fromFaq(question);
  const key = request.headers.get("X-Spektr-Key") || env?.GROQ_API_KEY;
  if (!key) return json(local ? {answer:local,source:"faq"} : {answer:"В справочнике точного совпадения нет. Можно подключить Groq под чатом.",source:"none"});
  if (!/^gsk_[a-zA-Z0-9_-]{1,250}$/.test(key)) return json({answer:"Проверьте ключ Groq в настройках под чатом.",source:"none"});
  let result;
  try { result = await fromGroq(question, key); } catch { result = {status:503}; }
  if (!result.status) return json({answer:result.answer || unknown,source:"model"});
  const hint = result.status === 401 || result.status === 403
    ? "Groq отклонил ключ. Проверьте его в настройках под чатом."
    : result.status === 429
      ? "Лимит Groq исчерпан. Попробуйте позже."
      : "Модель Groq сейчас недоступна. Попробуйте позже.";
  return json({answer:local ? local + "\n\n" + hint : hint,source:local ? "faq" : "none"});
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/api/ask" && request.method === "POST") return ask(request, env);
    if (path !== "/" || request.method !== "GET") return new Response("Not found", {status:404});
    return new Response(page, {headers:{
      "Content-Type":"text/html;charset=UTF-8",
      "Cache-Control":"no-store",
      "Referrer-Policy":"no-referrer",
      "X-Content-Type-Options":"nosniff",
      "Content-Security-Policy":"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'"
    }});
  }
};

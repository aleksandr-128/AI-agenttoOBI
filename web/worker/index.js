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
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Спектр · Поддержка общежития</title>
<style>
:root{color-scheme:light;--blue:#064bb8;--navy:#0d2952;--line:#d7e3f3;--muted:#506683}
*{box-sizing:border-box}
body{margin:0;color:var(--navy);background:#eff4fb;font:16px/1.5 system-ui,sans-serif}
main{width:min(980px,calc(100% - 48px));margin:0 auto 36px}
header,.brand,.controls,form,.tools,.examples{display:flex;align-items:center}
header{padding:24px 0;justify-content:space-between;gap:12px}
.brand{font-weight:680;gap:12px;font-size:17px;line-height:1.25}
.mark{display:flex;align-items:center;justify-content:center;gap:3px;background:var(--blue);border-radius:11px;width:42px;height:42px;flex-shrink:0}
.mark i{background:white;width:3px;border-radius:4px;height:11px;transform:skewX(-13deg);animation:wake .85s both}
.mark i:nth-child(2){height:21px;animation-delay:.1s}.mark i:nth-child(3){height:26px;animation-delay:.2s}.mark i:last-child{height:16px;animation-delay:.3s}
.brand small{display:block;color:var(--muted);font-size:13px;font-weight:450;margin-top:3px}
button,input{font:inherit}button{cursor:pointer;transition:background .2s,transform .2s;border:0;color:var(--blue);font-weight:600;background:white}
button:hover{background:#e8f1ff}button:active{transform:scale(.97)}
button:disabled{opacity:.55;cursor:wait}button:focus-visible,input:focus-visible{outline:3px solid #78abfa;outline-offset:3px}
.tools{position:relative}.settings,.example{border-radius:12px;border:1px solid var(--line);font-size:14px;padding:10px 15px}
.settings{display:flex;align-items:center;gap:8px;white-space:nowrap}
.settings svg{width:18px;height:18px}
#panel{position:absolute;z-index:3;top:calc(100% + 10px);right:0;width:min(380px,calc(100vw - 32px));padding:20px;border-radius:18px;background:white;box-shadow:0 12px 50px #08245329;border:1px solid var(--line);animation:rise .24s both}
#panel p{font-size:14px;color:var(--muted);margin:10px 0 0}#panel input{margin-top:10px;width:100%;padding:12px;border-radius:10px;border:1px solid var(--line)}
#disconnect{margin-top:10px;padding:6px 0}a{color:var(--blue)}
article{border-radius:24px;background:white;box-shadow:0 15px 48px #113e7a0e;overflow:hidden}
.hero{background:linear-gradient(112deg,#042e79 0%,#0648b0 55%,#0861ce);position:relative;isolation:isolate;color:white;padding:42px 44px;overflow:hidden}
.hero:before{content:'';position:absolute;inset:0;background:linear-gradient(#fff1 1px,transparent 1px),linear-gradient(90deg,#fff1 1px,transparent 1px);background-size:27px 27px;mask-image:linear-gradient(90deg,transparent,#000);z-index:-2}
.hero svg{position:absolute;height:100%;width:60%;right:-2%;bottom:0;z-index:-1;mask-image:linear-gradient(90deg,transparent,black 21%)}
.outline{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 1.65s ease-out forwards}
.facade{animation:appear 1.15s .26s both}
h1{font-size:clamp(48px,7vw,72px);line-height:1.05;letter-spacing:-.05em;margin:0 0 10px}
.hero p{margin:0;font-size:18px;font-weight:450;color:#d9ecff}
.chat{padding:28px 36px 32px}
#messages{max-height:46vh;min-height:175px;overflow:auto;display:flex;flex-direction:column;gap:14px;padding:3px 4px 14px;scrollbar-width:thin}
.msg{white-space:pre-wrap;overflow-wrap:anywhere;align-self:flex-start;border-radius:4px 18px 18px;padding:15px 19px;background:#eff5ff;max-width:min(86%,550px);animation:rise .32s ease-out both}
.msg.user{align-self:flex-end;background:var(--blue);color:white;border-radius:18px 4px 18px 18px}
.msg small{display:block;font-size:13px;margin-top:6px;color:var(--muted)}
.examples{flex-wrap:wrap;gap:9px;margin:12px 0 18px}
.example{border-radius:22px;text-align:left;font-weight:500;animation:rise .42s .13s backwards}
.example:nth-child(2){animation-delay:.21s}.example:nth-child(3){animation-delay:.29s}
form{padding:7px;gap:8px;border:1px solid #b9cee8;border-radius:16px;transition:box-shadow .2s}
form:focus-within{box-shadow:0 0 0 3px #dceaff;border-color:var(--blue)}
#question{flex:1;min-width:0;border:0;background:transparent;padding:10px;outline:none;color:var(--navy)}
#submit{background:var(--blue);color:white;border-radius:11px;padding:12px 20px}
#submit:hover{background:#053982}
#pending{margin:0 0 10px 6px;font-size:14px;color:var(--muted)}
#pending span{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--blue);margin:0 2px;animation:pulse 1s infinite alternate}
#pending span:nth-child(2){animation-delay:.18s}#pending span:nth-child(3){animation-delay:.36s}
@keyframes rise{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes appear{from{opacity:0}to{opacity:1}}
@keyframes pulse{from{opacity:.3}to{transform:translateY(-5px)}}
@keyframes wake{from{transform:skewX(-13deg) scaleY(.1)}}
@media(max-width:670px){
 main{width:calc(100% - 24px)}header{padding:16px 3px}.brand{font-size:14px;gap:8px}.brand small{font-size:12px}.mark{width:34px;height:36px}
 .settings{padding:9px;font-size:13px;gap:5px}.hero{padding:29px 20px 34px}.hero p{font-size:15px;max-width:160px}
 .hero svg{width:79%;right:-22%;height:88%;opacity:.8;mask-image:linear-gradient(90deg,transparent 7%,black 45%)}
 .chat{padding:17px 13px}article{border-radius:18px}#messages{min-height:136px;max-height:39vh}.msg{padding:12px 14px;max-width:95%}
 .examples{gap:6px}.example{font-size:14px;padding:7px 11px}#submit{padding:12px;font-size:14px}#question{padding:8px 4px}
}
@media(prefers-reduced-motion:reduce){*,*::before{animation:none!important;transition:none!important}.outline{stroke-dashoffset:0}}
</style></head>
<body><main>
<header>
<div class="brand"><div class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div>МГТУ им. Н. Э. Баумана<small>Учебный проект</small></div></div>
<div class="tools">
<button id="settings" class="settings" aria-controls="panel" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="7" cy="15" r="5"/><path d="M10.5 11.5 20 2m-4 4 3 3m-6 0 2 2"/></svg><span id="mode">Ключ Groq</span></button>
<div id="panel" hidden>
<label for="key"><b>API-ключ Groq</b></label>
<input id="key" type="password" placeholder="gsk_…" maxlength="256" autocomplete="off" spellcheck="false">
<p id="key-status" role="status">Вставьте ключ и отправьте вопрос. Ключ действует до перезагрузки страницы.</p>
<p>С ключом вопросы отправляются в Groq. <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer">Получить ключ</a></p>
<button type="button" id="disconnect" hidden>Удалить ключ</button>
</div></div>
</header>
<article>
<div class="hero"><h1>Спектр</h1><p>IT-поддержка общежития</p>
<svg viewBox="0 0 570 220" preserveAspectRatio="xMidYMax slice" fill="none" stroke="#abd9ff" stroke-width="1.2" aria-hidden="true">
<defs>
<pattern id="window" width="23" height="31" patternUnits="userSpaceOnUse"><path d="M4 5H17V25H4ZM4 12H17M10 5V25M2 27H19"/></pattern>
<g id="column"><path d="M0 0H19V5H0ZM2 6H17L19 88H0ZM5 8L4 86M9 8V86M13 8L14 86M-2 89H21V95H-2Z"/></g>
<g id="wing"><path d="M0 220V96H175V220" fill="url(#window)"/><path d="M0 96H175M0 91H175M0 125H175M0 155H175M0 186H175M0 191H175M0 215H175"/></g>
</defs>
<g opacity=".43"><path d="M322 0V220M145 0V220M496 0V220M0 73H570M0 198H570" stroke-dasharray="3 6"/><circle cx="322" cy="123" r="112"/><path d="M72 48H555M122 44V52M522 44V52"/></g>
<g class="facade" opacity=".8"><use href="#wing" x="-4"/><use href="#wing" x="473"/>
<path d="M126 220V75H202V220M442 220V75H518V220" fill="#0755b9"/>
<path d="M133 220V94H194V220M450 220V94H511V220" fill="url(#window)"/>
<path d="M120 75H205M120 81H205M439 75H524M439 81H524M126 92H197M447 92H518M126 184H196M448 184H518"/>
<path d="M177 220V74L322 17L467 74V220" fill="#094ca8"/>
<path d="M192 70L322 20L452 70ZM209 64L322 23L435 64ZM167 75H477V81H167ZM176 86H468V95H176Z"/>
<circle cx="322" cy="48" r="12"/><path d="M322 36V60M310 48H334M296 47H254M348 47H390"/>
<path d="M186 96H458V190H186Z" fill="url(#window)" opacity=".55"/>
<g fill="#0648a0" transform="translate(189 97)"><use href="#column"/><use href="#column" x="35"/><use href="#column" x="70"/><use href="#column" x="105"/><use href="#column" x="142"/><use href="#column" x="177"/><use href="#column" x="212"/><use href="#column" x="247"/></g>
<path d="M178 192H466M175 198H469M170 204H474M164 210H480M159 216H485"/></g>
<path class="outline" stroke="#e3f4ff" stroke-width="1.8" pathLength="1" d="M0 90H120V73H164L322 12L480 73H524V90H570"/>
</svg></div>
<section class="chat" aria-label="Чат поддержки">
<div id="messages" role="log" aria-live="polite"><div class="msg">Здравствуйте! Помогу с Wi-Fi, подключением устройств и вопросами по заявкам. Что случилось?</div></div>
<div id="pending" role="status" hidden><span></span><span></span><span></span> Ищу ответ</div>
<div class="examples" id="examples">
<button type="button" class="example" data-question="Как называется наша сеть?">Название Wi-Fi</button>
<button type="button" class="example" data-question="Забыл пароль. Можно восстановить его здесь?">Забыл пароль</button>
<button type="button" class="example" data-question="Где посмотреть, взяли ли заявку в работу?">Статус заявки</button>
</div>
<form id="chat"><input id="question" placeholder="Задайте вопрос…" aria-label="Вопрос" maxlength="400" required autocomplete="off"><button id="submit" type="submit">Отправить</button></form>
</section>
</article></main>
<script>
const byId = id => document.getElementById(id);
const panel = byId('panel');
const keyInput = byId('key');
function togglePanel(open) {
  panel.hidden = !open;
  byId('settings').setAttribute('aria-expanded', String(open));
  if (open) keyInput.focus();
}
byId('settings').onclick = () => togglePanel(panel.hidden);
document.addEventListener('click', event => {
  if (!event.target.closest('.tools')) togglePanel(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !panel.hidden) {
    togglePanel(false);
    byId('settings').focus();
  }
});
function validKey(key) {
  return /^gsk_[a-zA-Z0-9_-]{1,250}$/.test(key);
}
function updateKey() {
  const key = keyInput.value.trim();
  byId('disconnect').hidden = !key;
  byId('mode').textContent = validKey(key) ? 'Groq' : 'Ключ Groq';
  byId('key-status').textContent = !key ? 'Ключ действует до перезагрузки страницы.' :
    validKey(key) ? 'Ключ применится автоматически при отправке вопроса.' : 'Проверьте ключ. Он начинается с gsk_.';
}
keyInput.addEventListener('input', updateKey);
keyInput.addEventListener('keydown', event => {
  if (event.key === 'Enter' && validKey(keyInput.value.trim())) {
    togglePanel(false);
    byId('question').focus();
  }
});
byId('disconnect').onclick = () => {
  keyInput.value = '';
  updateKey();
};
function showMessage(text, kind, source) {
  const block = document.createElement('div');
  block.className = 'msg ' + kind;
  block.textContent = text;
  if (source) {
    const label = document.createElement('small');
    label.textContent = source;
    block.append(label);
  }
  const log = byId('messages');
  log.append(block);
  log.scrollTop = log.scrollHeight;
}
byId('examples').addEventListener('click', event => {
  if (!event.target.dataset.question || byId('submit').disabled) return;
  byId('question').value = event.target.dataset.question;
  byId('chat').requestSubmit();
});
byId('chat').addEventListener('submit', async event => {
  event.preventDefault();
  const question = byId('question').value.trim();
  if (!question || byId('submit').disabled) return;
  const apiKey = keyInput.value.trim();
  if (apiKey && !validKey(apiKey)) {
    updateKey();
    togglePanel(true);
    return;
  }
  togglePanel(false);
  showMessage(question, 'user');
  byId('question').value = '';
  byId('submit').disabled = true;
  byId('pending').hidden = false;
  try {
    const response = await fetch('/api/ask', {
      method:'POST',
      headers:{'Content-Type':'application/json', ...(apiKey ? {'X-Spektr-Key':apiKey} : {})},
      body:JSON.stringify({question})
    });
    const data = await response.json();
    if (!response.ok) throw new Error();
    if (apiKey && keyInput.value.trim() === apiKey) {
      byId('key-status').textContent = data.source === 'model' ? 'Groq отвечает.' : 'Запрос к Groq не удался. Подробности в чате.';
    }
    showMessage(data.answer, 'assistant', data.source === 'model' ? 'Подбор ответа · Groq' : data.source === 'faq' ? 'Справочник' : '');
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
  if (!key) return json(local ? {answer:local,source:"faq"} : {answer:"В справочнике точного совпадения нет. Для поиска с моделью введите ключ в меню «Ключ Groq» вверху страницы.",source:"none"});
  if (!/^gsk_[a-zA-Z0-9_-]{1,250}$/.test(key)) return json({answer:"Проверьте ключ Groq в меню «Ключ Groq».",source:"none"});
  let result;
  try { result = await fromGroq(question, key); } catch { result = {status:503}; }
  if (!result.status) return json({answer:result.answer || unknown,source:"model"});
  const hint = result.status === 401 || result.status === 403
    ? "Groq отклонил ключ. Проверьте его в меню «Ключ Groq»."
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

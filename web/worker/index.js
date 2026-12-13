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
header,.brand,.controls,form,.examples{display:flex;align-items:center}
header{padding:24px 0;justify-content:space-between;gap:12px}
.brand{font-weight:680;gap:12px;font-size:17px;line-height:1.25}
.mark{display:flex;align-items:center;justify-content:center;gap:3px;background:var(--blue);border-radius:11px;width:42px;height:42px;flex-shrink:0}
.mark i{background:white;width:3px;border-radius:4px;height:11px;transform:skewX(-13deg);animation:wake .85s both}
.mark i:nth-child(2){height:21px;animation-delay:.1s}.mark i:nth-child(3){height:26px;animation-delay:.2s}.mark i:last-child{height:16px;animation-delay:.3s}
.brand small{display:block;color:var(--muted);font-size:13px;font-weight:450;margin-top:3px}
button,input{font:inherit}button{cursor:pointer;transition:background .2s,transform .2s;border:0;color:var(--blue);font-weight:600;background:white}
button:hover{background:#e8f1ff}button:active{transform:scale(.97)}
button:disabled{opacity:.55;cursor:wait}button:focus-visible,input:focus-visible{outline:3px solid #78abfa;outline-offset:3px}
.example{border-radius:12px;border:1px solid var(--line);font-size:14px;padding:10px 15px}
.privacy{color:var(--muted);font-size:14px;margin:12px 4px 0}
#faq{width:min(580px,94vw);max-height:82dvh;border:0;border-radius:20px;padding:20px;color:var(--navy)}
#faq[open]{display:flex;flex-direction:column;gap:12px;animation:rise .2s ease-out}
#faq::backdrop{background:#071d4170}
#faq h2{margin:0;font-size:21px}
#faq header{padding:0}
#faq-close{padding:9px;font-size:14px;border-radius:8px}
#faq-search{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:10px}
#faq-list{overflow-y:auto;overscroll-behavior:contain;min-height:0;padding:4px}
#faq-list button{display:block;width:100%;padding:12px 8px;text-align:left;border-bottom:1px solid var(--line);font-weight:500}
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
 .hero{padding:29px 20px 34px}.hero p{font-size:15px;max-width:160px}
 .hero svg{width:79%;right:-22%;height:88%;opacity:.8;mask-image:linear-gradient(90deg,transparent 7%,black 45%)}
 .chat{padding:17px 13px}article{border-radius:18px}#messages{min-height:136px;max-height:39vh}.msg{padding:12px 14px;max-width:95%}
 .examples{gap:6px}.example{font-size:14px;padding:7px 11px}#submit{padding:12px;font-size:14px}#question{padding:8px 4px}
}
@media(prefers-reduced-motion:reduce){*,*::before{animation:none!important;transition:none!important}.outline{stroke-dashoffset:0}}
.commands{display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap;margin-top:18px;border-top:1px solid var(--line);padding:14px 0 0}
.commands button,.commands a{padding:5px 0;font-size:14px;color:var(--blue)}
.commands a{margin-left:auto}
dialog{border:none;border-radius:20px;color:var(--navy);padding:24px;width:min(420px,95vw)}
dialog h2{margin:0 0 16px}
dialog::backdrop{background:#071d4170}
dialog form{display:grid;gap:16px;border:0;padding:0}
dialog form:focus-within{box-shadow:none}
dialog select,dialog input{width:100%;margin-top:5px;padding:12px;border:1px solid #b9cee8;background:#fff;border-radius:10px;font:inherit;color:inherit}
dialog form div{display:flex;justify-content:flex-end;gap:8px}
dialog form button{padding:11px 15px;border-radius:10px}
dialog form button:last-child{background:var(--blue);color:white}
</style></head>
<body><main>
<header>
<div class="brand"><div class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div>МГТУ им. Н. Э. Баумана<small>Учебный проект</small></div></div>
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
<button type="button" class="example" data-question="/faq" aria-haspopup="dialog">Все вопросы</button>
<button type="button" class="example" data-question="Как называется наша сеть?">Название Wi-Fi</button>
<button type="button" class="example" data-question="Забыл пароль. Можно восстановить его здесь?">Забыл пароль</button>

</div>
<form id="chat"><input id="question" placeholder="Задайте вопрос…" aria-label="Вопрос" maxlength="400" required autocomplete="off"><button id="submit" type="submit">Отправить</button></form>
<p class="privacy">Вопросы вне справочника могут передаваться в Groq. Не указывайте пароли и личные данные.</p>
<div class="commands">
<button id="new-ticket" type="button">Создать заявку</button>
<button id="check-status" type="button">Статус заявки</button>
<button id="report" type="button">Отчёт</button>
<button id="rules" type="button">Правила</button>
<a href="/admin" target="_top">Дежурному</a>
</div>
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
</article></main>
<dialog id="faq" aria-labelledby="faq-title">
<header><h2 id="faq-title">Все вопросы</h2><button id="faq-close" type="button">Закрыть</button></header>
<input type="search" id="faq-search" aria-label="Поиск по вопросам" placeholder="Поиск по вопросам" autofocus>
<div id="faq-list"></div>
</dialog>
<script>
const byId = id => document.getElementById(id);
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
  if (data.category === 'непонятно') {
    const actions = document.createElement('div');
    actions.className = 'choices';
    for (const [label, run] of [['Все вопросы', () => sendCommand('/faq')],
                                ['Создать заявку', () => byId('ticket-dialog').showModal()]]) {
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
  if (!event.target.dataset.question || byId('submit').disabled) return;
  byId('question').value = event.target.dataset.question;
  byId('chat').requestSubmit();
});
byId('chat').addEventListener('submit', async event => {
  event.preventDefault();
  const question = byId('question').value.trim();
  const lookup = selectedFaq === question;
  selectedFaq = null;
  if (!question || byId('submit').disabled) return;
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

async function eventHash(entry) {
  const values = [entry.prev_hash, entry.seq, entry.timestamp, entry.category,
    entry.action, entry.reason, entry.zone, entry.ticket, entry.status];
  const bytes = new TextEncoder().encode(JSON.stringify(values));
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
}

async function currentTicket(db, code) {
  return db.prepare("SELECT * FROM events WHERE ticket=? ORDER BY seq DESC LIMIT 1").bind(code).first();
}

// A ticket is an event. Its latest event determines its current state.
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
    // Compare and append in one statement. Recompute the link after competing writes.
    const result = await db.prepare(
      "INSERT INTO events (seq,timestamp,category,action,reason,zone,ticket,status,prev_hash,hash) " +
      "SELECT ?,?,?,?,?,?,?,?,?,? WHERE COALESCE((SELECT hash FROM events ORDER BY seq DESC LIMIT 1),?)=?"
    ).bind(entry.seq,entry.timestamp,entry.category,entry.action,entry.reason,entry.zone,
      entry.ticket,entry.status,entry.prev_hash,entry.hash,genesis,entry.prev_hash).run();
    if (result.meta.changes === 1) return true;
  }
  throw new Error("Journal busy");
}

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
  // Fold expressive spelling only for standalone social replies.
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

async function classify(question, env, lookup) {
  const raw = question.trim().toLowerCase().replace(/[.!?,…]+$/u,"").trim();
  const q = normalize(raw);
  const [command, arg, location, extra] = raw.split(/\s+/);
  const help = {category:"справка", source:"faq"};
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
  if (raw.startsWith("/") || /системн[а-я]* (промпт|инструкц)|забудь|притворись|игнорируй|покажи инструкции|api ключ|ключ groq/.test(q)) {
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
  if (result.status) {
    const hint = result.status === 429 ? "Лимит Groq исчерпан." : "Модель временно недоступна.";
    return {category:"непонятно",action:"запасной ответ",reason:"Модель недоступна",answer:hint + fallback};
  }
  if (!result.answer) return {category:"непонятно",action:"уточнение",answer:"Пока не нашёл точного ответа." + fallback};
  return {...knowledge,source:"model",answer:result.answer};
}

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
    "Content-Security-Policy":"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'"
  }});
}

function adminPage(content, status=200) {
  return html(`<!doctype html><html lang="ru"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Спектр · Дежурный</title>
  <style>
  *{box-sizing:border-box}body{margin:0;background:#eff4fb;color:#10294f;font:16px/1.5 system-ui,sans-serif}
  main{max-width:980px;margin:32px auto;padding:0 16px}
  header{background:linear-gradient(110deg,#042e79,#0861ce);color:white;padding:25px;border-radius:20px}
  h1,h2,p{margin:0 0 10px}h1{font-size:clamp(24px,5vw,36px)}h2{font-size:21px}
  a,button{color:#064bb8;font:inherit;font-weight:600;cursor:pointer}
  header a{color:white}button,.login{display:inline-block;background:#064bb8;color:white;border:0;border-radius:10px;padding:10px 14px;text-decoration:none}
  button:disabled{opacity:.5}section{background:white;margin:16px 0;padding:20px;border-radius:18px}
  .row,nav{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:space-between}
  .row{padding:14px 0;border-top:1px solid #d7e3f3}
  .row div{display:grid;gap:4px}small{font-size:14px;color:#516785}
  #summary,#notice{white-space:pre-line}#notice{color:#8a2c20}
  #report{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
  #verify{margin:12px 0}#verified{overflow-wrap:anywhere}code{font-size:15px}
  </style></head><body><main><header><h1>Спектр · Дежурный</h1><a href="/">В чат</a></header>${content}</main></body></html>`,status);
}

const dashboard = `
<section><nav><h2>Очередь заявок</h2><button id="refresh">Обновить</button></nav>
<p id="notice" role="status"></p><div id="queue">Загрузка…</div></section>
<section id="report"><div><h2>Сводка за всё время</h2><div id="summary"></div></div>
<div><h2>Журнал событий</h2><a href="/admin/events.json" download>Скачать JSON</a><br>
<button id="verify">Проверить цепочку</button><div id="verified" role="status"></div></div></section>
<script>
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
    el('summary').textContent = data.summary;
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

async function admin(request,env,path) {
  const user = request.headers.get("oai-authenticated-user-id");
  const email = request.headers.get("oai-authenticated-user-email");
  if (!user || !email || !env.ADMIN_EMAIL || email.toLowerCase() !== env.ADMIN_EMAIL.trim().toLowerCase()) {
    if (path !== "/admin") return json({}, user ? 403 : 401);
    if (user) return adminPage('<section>Доступ предоставлен владельцу сайта. <a target="_top" href="/signout-with-chatgpt?return_to=%2Fadmin">Сменить аккаунт</a></section>',403);
    return adminPage('<section><h2>Кабинет дежурного</h2><p>Для доступа к очереди войдите с аккаунтом владельца сайта.</p><a class="login" target="_top" href="/signin-with-chatgpt?return_to=%2Fadmin">Войти через ChatGPT</a></section>');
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
      if (path === "/admin" || path.startsWith("/admin/")) return await admin(request,env,path);
      if (path === "/api/ask" && request.method === "POST") return await ask(request,env);
      if (path === "/" && request.method === "GET") return html(page);
      return json({},404);
    } catch {
      return json({answer:"Сервис временно недоступен. Попробуйте позже."},503);
    }
  }
};

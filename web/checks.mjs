import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import site from './worker/index.js';

const url = 'https://spektr.test';
const page = await (await site.fetch(new Request(url))).text();
new Script(page.match(/<script>([\s\S]+)<\/script>/)[1]);
assert.doesNotMatch(page, />Подключить</);
assert.match(page, /prefers-reduced-motion/);

async function ask(question, serverKey) {
  const request = new Request(url + '/api/ask', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({question})
  });
  const reply = await site.fetch(request, {GROQ_API_KEY:serverKey});
  assert.equal(reply.status, 200);
  return reply.json();
}

const faq = JSON.parse(await readFile(new URL('../faq.json', import.meta.url), 'utf8'));
for (const [question, answer] of Object.entries(faq)) {
  assert.equal((await ask(question)).answer, answer, question);
}
console.log('Проверено вопросов из faq.json:', Object.keys(faq).length);

const originalFetch = globalThis.fetch;
try {
  const question = 'Мобильник видит точку доступа, а лэптоп её не находит';
  globalThis.fetch = async (target, options) => {
    assert.equal(target, 'https://api.groq.com/openai/v1/chat/completions');
    assert.equal(options.headers.Authorization, 'Bearer gsk_test');
    assert.equal(JSON.parse(options.body).messages[1].content, question);
    return Response.json({choices:[{message:{content:'5'}}]});
  };
  const reply = await ask(question, 'gsk_test');
  assert.equal(reply.source, 'model');
  assert.match(reply.answer, /обнови список сетей/);
  assert.ok(!JSON.stringify(reply).includes('gsk_test'));
  globalThis.fetch = async () => new Response(null, {status:401});
  assert.match((await ask(question, 'gsk_test')).answer, /временно недоступно/);
  globalThis.fetch = async () => new Response(null, {status:429});
  assert.match((await ask(question, 'gsk_test')).answer, /Лимит/);
  console.log('Проверены имитации ответа Groq и ошибок 401 и 429.');
} finally {
  globalThis.fetch = originalFetch;
}

// Проверка повторных отправок в упрощённой модели страницы.
const controls = new Map();
function makeControl() {
  const handlers = {};
  return {
    value:'', children:[], handlers,
    addEventListener(name, callback) { handlers[name] = callback; },
    append(child) { this.children.push(child); },
    focus() {}, setAttribute() {}
  };
}
for (const [,id] of page.matchAll(/ id="([^"]+)"/g)) controls.set(id, makeControl());
const get = id => controls.get(id);
const requests = [];
const script = new Script(page.match(/<script>([\s\S]+)<\/script>/)[1]);
script.runInNewContext({
  document:{getElementById:get, createElement:makeControl, addEventListener() {}},
  fetch: async (target, options) => {
    requests.push(options.headers['X-Spektr-Key']);
    return Response.json({answer:'Ответ',source:'model'});
  }
});
assert.doesNotMatch(page, /GROQ_API_KEY|gsk_|X-Spektr-Key|type="password"/i);
for (let i=0; i<2; i++) {
  get('question').value = 'Как называется наша сеть?';
  await get('chat').handlers.submit({preventDefault() {}});
}
assert.deepEqual(requests,[undefined,undefined]);
assert.equal(get('messages').children.length, 4);
console.log('Чат отправляет вопросы без запроса ключа у посетителя.');

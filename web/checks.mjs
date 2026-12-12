import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import site from './worker/index.js';

const url = 'https://spektr.test';
const page = await (await site.fetch(new Request(url))).text();
new Script(page.match(/<script>([\s\S]+)<\/script>/)[1]);
assert.doesNotMatch(page, />Подключить</);
assert.match(page, /prefers-reduced-motion/);

async function ask(question, key) {
  const request = new Request(url + '/api/ask', {
    method:'POST',
    headers:{'Content-Type':'application/json', ...(key ? {'X-Spektr-Key':key} : {})},
    body:JSON.stringify({question})
  });
  const reply = await site.fetch(request, {});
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
  assert.match((await ask(question, 'gsk_test')).answer, /отклонил ключ/);
  globalThis.fetch = async () => new Response(null, {status:429});
  assert.match((await ask(question, 'gsk_test')).answer, /Лимит/);
  console.log('Проверены имитации ответа Groq и ошибок 401 и 429.');
} finally {
  globalThis.fetch = originalFetch;
}

// Проверка двух отправок и удаления ключа в упрощённой модели страницы.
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
get('key').value = 'gsk_test';
get('key').handlers.input();
for (let i=0; i<3; i++) {
  if (i===2) get('disconnect').onclick();
  get('question').value = 'Как называется наша сеть?';
  await get('chat').handlers.submit({preventDefault() {}});
}
assert.deepEqual(requests,['gsk_test','gsk_test',undefined]);
assert.equal(get('messages').children.length, 6);
console.log('Повторная отправка и удаление ключа проверены.');

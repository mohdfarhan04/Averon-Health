const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

test('Assessment proxy, contact service and simulated Sheets delivery', async t => {
  process.env.SPREADSHEET_ID = 'test';
  process.env.FRONTEND_URL = 'http://localhost:3001';
  const storage = require('./sheets');
  const writes = [];
  let failRead = false;
  const values = {
    async get() {
      if (failRead) throw Error('Unavailable');
      return { data: { values: [['Timestamp']] } };
    },
    async append(options) { writes.push(options); },
    async update() { throw Error('Unexpected header write'); },
  };
  t.mock.method(storage, 'sheets', () => ({ spreadsheets: { values } }));
  const app = require('./server');
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  process.env.AVERON_CONTACT_URL = base + '/api/contact';
  const { POST } = await import(pathToFileURL(path.resolve(__dirname, '../frontend/app/api/contact/route.js')));
  const submit = body => POST(new Request('http://localhost:3001/api/contact', { method: 'POST', body: JSON.stringify(body) }));
  const contact = { firstName: ' Alex ', email: 'alex@example.org', practice: 'Test', service: 'Practice Consulting' };
  assert.equal((await submit({})).status, 400);
  assert.equal((await submit({ ...contact, phone: '123' })).status, 400);
  const response = await submit(contact);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(writes[0].valueInputOption, 'RAW');
  assert.deepEqual(writes[0].requestBody.values[0].slice(1), ['Alex', '', contact.email, '', 'Test', '', '', contact.service, '', 'website']);
  failRead = true;
  assert.equal((await submit(contact)).status, 502);
  assert.equal(writes.length, 1);
  const redirect = await fetch(base + '/frontend/averon-main.html?ref=test', { redirect: 'manual' });
  assert.equal(redirect.headers.get('location'), 'http://localhost:3001/?ref=test');
  assert.equal((await fetch(base + '/frontend/package.json')).status, 404);
});

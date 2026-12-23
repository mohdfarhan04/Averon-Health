const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const base = new URL(process.env.TEST_SITE || 'http://127.0.0.1:3001');
if (!['127.0.0.1', 'localhost'].includes(base.hostname)) throw Error('Use a local test server');

async function check(browser) {
  const page = await browser.newPage();
  const paths = new Set(['/', '/services', '/specialities', '/resources', '/blog', '/about', '/contact', '/payers']);
  const links = new Map();
  const ids = new Map();
  const errors = new Set();
  await page.route('**/*', route => {
    const request = route.request();
    if (new URL(request.url()).origin !== base.origin || request.method() !== 'GET') return route.abort();
    return route.continue();
  });
  page.on('pageerror', error => errors.add(error.message));
  page.on('response', response => {
    if (response.status() >= 400 && response.url().startsWith(base.origin)) {
      errors.add(response.status() + ' ' + response.url().split('?')[0]);
    }
  });

  for (const path of paths) {
    const response = await page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded' });
    if (!response.ok() || new URL(page.url()).pathname !== path) errors.add(path + ' returned ' + response.status() + ' at ' + page.url());
    await page.waitForSelector('main h1', { timeout: 10000 });
    await page.evaluate(() => Promise.all(Array.from(document.images, img => {
      img.loading = 'eager';
      return img.decode().catch(() => {});
    })));
    const info = await page.evaluate(() => ({
      ids: [...document.querySelectorAll('[id]')].map(el => el.id),
      hrefs: [...document.links].map(a => a.href),
      broken: [...document.images].filter(img => !img.naturalWidth).map(img => img.src),
    }));
    ids.set(path, new Set(info.ids));
    for (const asset of info.broken) errors.add(path + ' missing image ' + asset);
    for (const link of info.hrefs) {
      const { origin, pathname, hash } = new URL(link);
      if (origin !== base.origin) continue;
      paths.add(pathname);
      links.set(pathname + hash, path);
    }
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 1) errors.add(path + ' overflows at ' + width + ' by ' + overflow);
    }
    console.log('Checked', path);
  }
  for (const [href, source] of links) {
    const [path, hash] = href.split('#');
    if (hash && !ids.get(path)?.has(decodeURIComponent(hash))) errors.add(source + ' links to missing ' + href);
  }
  for (const [from, to] of Object.entries({
    '/index.html': '/', '/frontend/averon-main.html': '/', '/averon-main.html': '/',
    '/specialties': '/specialities', '/about-us': '/about', '/contact-us': '/contact', '/blogs': '/blog',
  })) {
    const response = await fetch(new URL(from + '?check=1', base), { redirect: 'manual' });
    const target = new URL(response.headers.get('location'), base);
    assert.equal(response.status, 308, from);
    assert.equal(target.href, new URL(to + '?check=1', base).href);
  }
  for (const path of ['/sitemap.xml', '/robots.txt']) {
    assert.equal((await fetch(new URL(path, base))).status, 200, path);
  }
  await page.goto(new URL('/contact', base).href, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('html[data-motion]');
  let submission;
  await page.route('**/api/contact', route => {
    submission = route.request().postDataJSON();
    return route.fulfill({ json: { success: true } });
  });
  await page.fill('#fn', 'Alex');
  await page.fill('#em', 'alex@example.org');
  await page.fill('#practice-name', 'Test Practice');
  await page.selectOption('#sv', { label: 'Payer Contracting' });
  await page.click('#assess-form button[type=submit]');
  await page.waitForSelector('#assess-form [role=status]', { timeout: 5000 });
  assert.equal(submission.service, 'Payer Contracting');
  assert.ok(submission.practice.startsWith('Test Practice'));
  console.log(paths.size, 'pages,', links.size, 'unique internal links, redirects and assessment UI');
  assert.deepEqual([...errors], []);
}

(async () => {
  const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' });
  try { await check(browser); } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

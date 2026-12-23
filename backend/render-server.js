const http = require('node:http');
const path = require('node:path');
const { once } = require('node:events');

module.exports = async function serveWebsite(api, port) {
  const dir = path.resolve(__dirname, '../frontend');
  const internal = api.listen(0, '127.0.0.1');
  await once(internal, 'listening');
  process.env.AVERON_CONTACT_URL = 'http://127.0.0.1:' + internal.address().port + '/api/contact';
  process.chdir(dir);
  const next = require(require.resolve('next', { paths: [dir] }));
  const site = next({ dev: false, dir, hostname: '0.0.0.0', port });
  await site.prepare();
  const handle = site.getRequestHandler();
  http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/api/health') return api(req, res);
    return handle(req, res);
  }).listen(port, '0.0.0.0', () => console.log('Website listening on port ' + port));
};

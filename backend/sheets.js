const fs = require('node:fs');
const path = require('node:path');

function credentials() {
  const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY } = process.env;
  if (GOOGLE_CLIENT_EMAIL && GOOGLE_PRIVATE_KEY) {
    return { client_email: GOOGLE_CLIENT_EMAIL, private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n') };
  }
  if (process.env.RENDER !== 'true') return null;
  for (const file of ['/etc/secrets/credentials.json', path.join(__dirname, 'credentials.json')]) {
    if (!fs.existsSync(file)) continue;
    const { client_email, private_key } = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (client_email && private_key) return { client_email, private_key };
  }
  return null;
}

function configured() {
  return Boolean(process.env.SPREADSHEET_ID && credentials());
}

function sheets(readOnly = false) {
  const { google } = require('googleapis');
  if (!configured()) throw new Error('Missing Google Sheets environment variables');
  const auth = new google.auth.GoogleAuth({
    credentials: credentials(),
    scopes: ['https://www.googleapis.com/auth/spreadsheets' + (readOnly ? '.readonly' : '')],
  });
  return google.sheets({ version: 'v4', auth });
}

module.exports = { configured, sheets };

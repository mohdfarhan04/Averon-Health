const { google } = require('googleapis');

function configured() {
  return Boolean(process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY && process.env.SPREADSHEET_ID);
}

function sheets(readOnly = false) {
  if (!configured()) throw new Error('Missing Google Sheets environment variables');
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets' + (readOnly ? '.readonly' : '')],
  });
  return google.sheets({ version: 'v4', auth });
}

module.exports = { configured, sheets };

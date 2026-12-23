require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const { sheets } = require('./sheets');

async function verify() {
  const { data } = await sheets(true).spreadsheets.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    fields: 'sheets(properties(title))',
  }, { timeout: 10000 });
  if (!data.sheets.some(sheet => sheet.properties.title === (process.env.SHEET_NAME || 'Contacts'))) {
    throw new Error('Configured tab missing');
  }
  console.log('Spreadsheet and contact tab accessible. No records read or written.');
}

verify().catch(error => {
  console.error('Check Google credentials, spreadsheet sharing and tab name.', error.code || 'Configuration error');
  process.exitCode = 1;
});

/**
 * Setudown Leads sheet webhook (Google Apps Script).
 *
 * Receives each website enquiry as JSON (sent by App\Http\Controllers\EnquiryController)
 * and appends it as a row to the "Leads" tab of the spreadsheet this script is bound to.
 *
 * Deploy as a Web App (Execute as: Me, Who has access: Anyone), then put the web app URL,
 * with the shared key appended, into the server .env:
 *
 *   LEADS_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec?key=YOUR_SHARED_KEY
 *
 * Set the same key in Project Settings > Script properties as SHARED_KEY.
 */

const SHEET_NAME = 'Leads';

const COLUMNS = [
  ['received_at', 'Received'],
  ['status', 'Status'],
  ['kind', 'Type'],
  ['name', 'Name'],
  ['email', 'Email'],
  ['phone', 'Phone / WhatsApp'],
  ['current_country', 'Current country'],
  ['destination_area', 'Destination area'],
  ['target_date', 'Timeframe'],
  ['household_size', 'Household'],
  ['service', 'Service'],
  ['rent_budget', 'Rent band'],
  ['source', 'Heard about us'],
  ['message', 'Message'],
  ['page', 'Page'],
  ['enquiry_id', 'Enquiry ID'],
];

function doPost(e) {
  try {
    const expected = PropertiesService.getScriptProperties().getProperty('SHARED_KEY');
    const provided = e && e.parameter ? e.parameter.key : null;
    if (expected && provided !== expected) {
      return respond_({ ok: false, error: 'forbidden' }, 403);
    }

    const payload = JSON.parse((e.postData && e.postData.contents) || '{}');
    const sheet = getSheet_();
    const row = COLUMNS.map(([key]) => {
      const value = payload[key];
      if (key === 'received_at' && value) {
        return new Date(value);
      }
      return value === undefined || value === null ? '' : String(value);
    });

    sheet.appendRow(row);
    return respond_({ ok: true });
  } catch (err) {
    return respond_({ ok: false, error: String(err) }, 500);
  }
}

// Visiting the URL in a browser confirms the deployment is alive.
function doGet() {
  return ContentService.createTextOutput('Setudown leads webhook is running.');
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(([, label]) => label));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sheet;
}

function respond_(body, code) {
  // Apps Script cannot set HTTP status codes on ContentService; the body carries the result.
  return ContentService.createTextOutput(JSON.stringify(Object.assign({ code: code || 200 }, body)))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to check the sheet and headers are created. */
function testAppend() {
  const fake = {
    postData: { contents: JSON.stringify({ received_at: new Date().toISOString(), status: 'New', kind: 'enquiry', name: 'Test Lead', email: 'test@example.com', phone: '+2348000000000', service: 'home-finder', page: '/contact' }) },
    parameter: { key: PropertiesService.getScriptProperties().getProperty('SHARED_KEY') },
  };
  Logger.log(doPost(fake).getContent());
}

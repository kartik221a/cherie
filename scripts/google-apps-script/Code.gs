/**
 * —————————————————————————————————————————————————————————————————
 *  LETTERS FROM CHERIE — Google Apps Script (newsletter backend)
 * —————————————————————————————————————————————————————————————————
 *  Stores newsletter subscribers in a PRIVATE Google Spreadsheet.
 *  No other backend, database, or paid service is used.
 *
 *  SETUP (also in documentation/newsletter-setup.md):
 *   1. Create a Google Spreadsheet, copy its ID from the URL.
 *   2. In the spreadsheet: Extensions → Apps Script, paste this file.
 *   3. Set the spreadsheet ID below (or via Project Settings → Script
 *      Properties: key SPREADSHEET_ID).
 *   4. Deploy → New deployment → type "Web app".
 *        - Execute as: Me
 *        - Who has access: Anyone
 *   5. Copy the /exec URL into the site's NEXT_PUBLIC_NEWSLETTER_ENDPOINT.
 *
 *  SPREADSHEET COLUMNS (created automatically):
 *   Subscriber ID | Email | First Name | Subscription Date | Source | Subscription Status
 *
 *  RESPONSES (postMessage payload, shape { v, status, nonce, message }):
 *   ok | duplicate | invalid | rate_limited | error | reconsent_required
 */

var CONFIG = {
  // Prefer Script Properties (Project Settings) — this is the fallback:
  SPREADSHEET_ID: 'PASTE_YOUR_SPREADSHEET_ID_HERE',
  SHEET_NAME: 'Subscribers',
  HEADERS: ['Subscriber ID', 'Email', 'First Name', 'Subscription Date', 'Source', 'Subscription Status'],
  STATUS_ACTIVE: 'Active',
  STATUS_UNSUBSCRIBED: 'Unsubscribed',
  STATUS_RESUBSCRIBED: 'Resubscribed',
  RATE_LIMIT_MAX: 3,          // submissions per email…
  RATE_LIMIT_WINDOW_SEC: 600, // …per 10 minutes
  MIN_FILL_MS: 1500,          // anti-bot: form must not be filled faster than this
  MAX_NAME_LENGTH: 40
};

var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getSpreadsheetId_() {
  var props = PropertiesService.getScriptProperties();
  return props.getProperty('SPREADSHEET_ID') || CONFIG.SPREADSHEET_ID;
}

function getSheet_() {
  var id = getSpreadsheetId_();
  if (!id || id.indexOf('PASTE_') === 0) {
    throw new Error('SPREADSHEET_ID is not configured. Set it in Code.gs or in Script Properties.');
  }
  var ss = SpreadsheetApp.openById(id);
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(CONFIG.HEADERS);
    sheet.getRange(1, 1, 1, CONFIG.HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Reply page: posts the JSON result to the parent window (the website). */
function reply_(result) {
  var payload = JSON.stringify(result);
  var origin = (result.__origin || '').replace(/[^https:/\-.a-zA-Z0-9]/g, '');
  result.__origin = undefined;
  var html =
    '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>' +
    '<script>' +
    'var payload = ' + JSON.stringify(payload) + ';' +
    'var targetOrigin = ' + JSON.stringify(origin || '*') + ';' +
    'try { parent.postMessage(JSON.parse(payload), targetOrigin); } catch (e) {' +
    '  parent.postMessage(JSON.parse(payload), "*"); }' +
    '<\/script>' +
    '</body></html>';
  var out = HtmlService.createHtmlOutput(html);
  out.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  return out;
}

function doGet() {
  return reply_({ v: 1, status: 'ok', message: 'Letters from Cherie endpoint is live.', nonce: 'healthcheck', __origin: '' });
}

function doPost(e) {
  var result = { v: 1, nonce: '', status: 'error', message: '', __origin: '' };
  try {
    var p = (e && e.parameter) ? e.parameter : {};
    result.nonce = String(p.nonce || '');
    result.__origin = String(p.page_origin || '');

    // ——— honeypot: pretend success, store nothing ———
    if (String(p.company_website || '').length > 0) {
      result.status = 'ok';
      result.message = 'ok';
      return reply_(result);
    }

    var email = String(p.email || '').trim().toLowerCase();
    var firstName = String(p.firstName || '').trim().replace(/[<>"'`]/g, '').slice(0, CONFIG.MAX_NAME_LENGTH);
    var source = String(p.source || 'website').slice(0, 40);
    var consent = String(p.consent || 'true') === 'true';
    var elapsedMs = parseInt(String(p.elapsed_ms || '0'), 10) || 0;

    // ——— validation ———
    if (!EMAIL_RE.test(email)) {
      result.status = 'invalid';
      result.message = 'That email address does not look valid.';
      return reply_(result);
    }
    if (!consent) {
      result.status = 'reconsent_required';
      result.message = 'Explicit consent is required to subscribe.';
      return reply_(result);
    }
    if (elapsedMs > 0 && elapsedMs < CONFIG.MIN_FILL_MS) {
      result.status = 'rate_limited';
      result.message = 'Submission rejected (too fast).';
      return reply_(result);
    }

    // ——— rate limiting per email (CacheService) ———
    var cache = CacheService.getScriptCache();
    var rateKey = 'nl_rate_' + Utilities.base64EncodeWebSafe(email).slice(0, 40);
    var count = cache.get(rateKey);
    if (count && parseInt(count, 10) >= CONFIG.RATE_LIMIT_MAX) {
      result.status = 'rate_limited';
      result.message = 'Too many attempts. Please try again in a little while.';
      return reply_(result);
    }

    // ——— critical section ———
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(30000)) {
      result.status = 'error';
      result.message = 'The mailbox is busy, please try again in a moment.';
      return reply_(result);
    }
    try {
      var sheet = getSheet_();
      var lastRow = sheet.getLastRow();
      var emails = lastRow > 1 ? sheet.getRange(2, 2, lastRow - 1, 1).getValues() : [];
      var rowIndex = -1; // 1-based sheet row
      for (var i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).trim().toLowerCase() === email) {
          rowIndex = i + 2;
          break;
        }
      }

      var now = new Date();
      var dateStr = Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');

      if (rowIndex === -1) {
        var id = Utilities.getUuid();
        sheet.appendRow([id, email, firstName, dateStr, source, CONFIG.STATUS_ACTIVE]);
        try { cache.put(rateKey, '1', CONFIG.RATE_LIMIT_WINDOW_SEC); }
        catch (cacheErr) {}
        result.status = 'ok';
        result.message = 'Subscribed.';
      } else {
        var existingStatus = String(sheet.getRange(rowIndex, 6).getValue() || CONFIG.STATUS_ACTIVE);
        if (existingStatus === CONFIG.STATUS_ACTIVE) {
          result.status = 'duplicate';
          result.message = 'This email is already subscribed.';
        } else {
          // Previously unsubscribed: only re-activate with the fresh explicit consent above.
          sheet.getRange(rowIndex, 3).setValue(firstName);
          sheet.getRange(rowIndex, 4).setValue(dateStr);
          sheet.getRange(rowIndex, 5).setValue(source);
          sheet.getRange(rowIndex, 6).setValue(CONFIG.STATUS_RESUBSCRIBED);
          result.status = 'ok';
          result.message = 'Welcome back — subscription restored with fresh consent.';
        }
        try {
          var c = parseInt(cache.get(rateKey) || '0', 10) + 1;
          cache.put(rateKey, String(c), CONFIG.RATE_LIMIT_WINDOW_SEC);
        } catch (cacheErr) {}
      }
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    result.status = 'error';
    result.message = 'Unexpected error: ' + (err && err.message ? err.message : err);
  }
  return reply_(result);
}

/** Optional helper — run manually once to create the sheet + headers. */
function setupSheet() {
  getSheet_();
  return 'Sheet ready.';
}

/** Optional helper — test a subscription without the website. */
function testSubscribe() {
  var fake = { parameter: { email: 'test@example.com', firstName: 'Test', consent: 'true', source: 'test', nonce: 'test', elapsed_ms: '5000' } };
  Logger.log(doPost(fake).getContent());
}

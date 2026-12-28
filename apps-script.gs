const KEY = "CHANGE-ME"; // set your own long secret before deploying
const HEAD = ["received","id","temple","vazhipadu","name","star","date","phone","amount","total","payment"];

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let s = book.getSheetByName("Bookings");
  if (!s) { s = book.insertSheet("Bookings"); s.appendRow(HEAD); }
  return s;
}
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
// The website sends one request per person.
function doPost(e) {
  const p = e.parameter;
  if (!p.name || !p.vazhipadu || !p.date || !p.phone) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = sheet_();
    if (p.id && s.getRange("B:B").createTextFinder(p.id).matchEntireCell(true).findNext()) return out_({ ok: true });
    const row = HEAD.map(function (h) {
      const v = String(h === "received" ? new Date().toISOString() : p[h] || "").slice(0, 200);
      return /^[=+\-@]/.test(v) ? "'" + v : v;
    });
    s.getRange(s.getLastRow() + 1, 1, 1, HEAD.length).setNumberFormat("@").setValues([row]);
    return out_({ ok: true });
  } finally { lock.releaseLock(); }
}
// Your software reads new bookings: URL?key=SECRET&after=0
function doGet(e) {
  if (KEY === "CHANGE-ME" || e.parameter.key !== KEY) return out_({ ok: false, error: "Wrong or unset key" });
  const rows = sheet_().getDataRange().getDisplayValues().slice(1);
  const after = Number(e.parameter.after) || 0;
  const bookings = rows.slice(after).map(function (r) {
    const o = {}; HEAD.forEach(function (h, i) { o[h] = r[i]; }); return o;
  });
  return out_({ ok: true, last: rows.length, bookings: bookings });
}

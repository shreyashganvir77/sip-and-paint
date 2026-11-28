/**
 * Mitts Paint Party — booking receiver.
 *
 * Paste this whole file into Extensions → Apps Script of your bookings
 * Google Sheet, set SECRET below, then Deploy → New deployment → Web app.
 * Full steps: google-apps-script/README.md in the website repo.
 */

// Must match BOOKING_SCRIPT_SECRET in Vercel. Any long random string.
const SECRET = "PASTE_THE_SAME_SECRET_AS_VERCEL_HERE";

// Drive folder that payment screenshots are saved into (created if missing).
const FOLDER_NAME = "Mitts Paint Party · Payment Screenshots";

const HEADERS = [
  "Submitted at",
  "Event",
  "Full Name",
  "Phone",
  "Email",
  "Age",
  "UPI Transaction ID",
  "Payment Screenshot",
  "Verified?",
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return json({ ok: false, error: "unauthorized" });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sheet = getSheet();
      const when = new Date();
      const screenshotUrl = saveScreenshot(data, when);

      sheet.appendRow([
        when,
        data.event || "",
        data.fullName || "",
        "'" + (data.phone || ""), // keep as text so Sheets doesn't mangle it
        data.email || "",
        data.age || "",
        data.transactionId || "",
        screenshotUrl,
        "",
      ]);
    } finally {
      lock.releaseLock();
    }

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Bookings") || ss.insertSheet("Bookings");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function saveScreenshot(data, when) {
  const match = /^data:(image\/[\w.+-]+);base64,(.+)$/.exec(data.screenshot || "");
  if (!match) return "";
  const ext = match[1].split("/")[1].replace("jpeg", "jpg");
  const stamp = Utilities.formatDate(when, "Asia/Kolkata", "yyyy-MM-dd HHmm");
  const name = `${stamp} · ${data.fullName || "guest"} · ${data.phone || ""}.${ext}`;
  const blob = Utilities.newBlob(Utilities.base64Decode(match[2]), match[1], name);
  return getFolder().createFile(blob).getUrl();
}

function getFolder() {
  const it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/** Run this once from the editor to grant Sheet + Drive permissions. */
function setup() {
  getSheet();
  getFolder();
}

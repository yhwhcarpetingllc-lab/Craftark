/**
 * YHWH TRUERISE — estimate requests → Google Sheet + Google Drive
 *
 * Paste this file into the Apps Script editor of the Google Sheet that should receive the requests
 * (Extensions → Apps Script). Setup steps are in google-apps-script/README.md.
 *
 * Script properties (Project Settings → Script properties):
 *   SECRET     long random string; must match GOOGLE_SCRIPT_SECRET in the website's environment
 *   FOLDER_ID  id of the Drive folder that will hold the photos (the part after /folders/ in its URL)
 *
 * Each request becomes one row. Its photos/plans go into a subfolder named "<date> – <name>",
 * and the row links to that subfolder.
 */

const SHEET_NAME = "Requests";

const COLUMNS = [
  ["receivedAt", "Received"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["role", "I am a"],
  ["need", "I need"],
  ["service", "Service"],
  ["property", "Property type"],
  ["area", "Area (sq ft)"],
  ["zip", "ZIP"],
  ["budget", "Budget"],
  ["details", "Project details"],
  ["filesLink", "Photos / plans"],
  ["fileCount", "Files"],
  ["page", "Sent from"],
  // New columns go at the end, so rows already in the sheet stay lined up with their headers
  ["language", "Language"],
];

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const body = JSON.parse(e.postData.contents);

    if (!body.secret || body.secret !== props.getProperty("SECRET")) {
      return json({ ok: false, error: "unauthorized" });
    }

    const data = body.data || {};
    const files = body.files || [];
    const receivedAt = new Date();

    let filesLink = "";
    if (files.length) {
      const root = DriveApp.getFolderById(props.getProperty("FOLDER_ID"));
      const stamp = Utilities.formatDate(receivedAt, "America/New_York", "yyyy-MM-dd HH:mm");
      const folder = root.createFolder(stamp + " – " + clean(data.name || "Unnamed"));
      files.forEach(function (f) {
        const bytes = Utilities.base64Decode(f.data);
        folder.createFile(Utilities.newBlob(bytes, f.type || "application/octet-stream", clean(f.name || "file")));
      });
      filesLink = folder.getUrl();
    }

    const row = Object.assign({}, data, { receivedAt: receivedAt, filesLink: filesLink, fileCount: files.length });

    // One writer at a time, so two requests arriving together never land on the same row
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sheet = getSheet();
      sheet.appendRow(
        COLUMNS.map(function (c) {
          return safeCell(row[c[0]]);
        }),
      );
    } finally {
      lock.releaseLock();
    }

    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: "server_error" });
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(
      COLUMNS.map(function (c) {
        return c[1];
      }),
    );
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  } else if (sheet.getLastColumn() < COLUMNS.length) {
    // A sheet created by an older version of this script: add the headers of the new columns
    sheet
      .getRange(1, 1, 1, COLUMNS.length)
      .setValues([
        COLUMNS.map(function (c) {
          return c[1];
        }),
      ])
      .setFontWeight("bold");
  }
  return sheet;
}

/** Stops a value like "=HYPERLINK(...)" typed into the form from running as a formula in the sheet. */
function safeCell(value) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return value;
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function clean(name) {
  return String(name).replace(/[\\/:*?"<>|\r\n]+/g, " ").trim().slice(0, 80) || "file";
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to approve Drive + Sheets access and create the header row. */
function setup() {
  getSheet();
  DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty("FOLDER_ID")).getName();
}

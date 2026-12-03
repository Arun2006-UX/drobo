// Google Apps Script backend for DROBO WARS 26
// 1. Create a Google Sheet and name the first tab "Registrations".
// 2. In Extensions > Apps Script, paste this code.
// 3. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.
// 4. Copy the Web App URL into config.js, then upload all website files again.

const SHEET_NAME = "Registrations";
const HEADERS = ["Timestamp","Participant Name","Team Name","College","Department","Year","Phone","Email","Team Members Count","Events","Other Team Members","Additional Information"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("Create a sheet tab named " + SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      new Date(), data.name || "", data.team || "", data.college || "",
      data.department || "", data.year || "", data.phone || "", data.email || "",
      data.members || "", data.events || "", data.memberNames || "", data.notes || ""
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

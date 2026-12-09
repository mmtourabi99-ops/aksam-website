/**
 * AKSAM (Alf Kessab Al Maghreb) — Google Sheets Live Lead Webhook
 *
 * Installation (takes ~45 seconds):
 * 1. Open your Google Sheet:
 *    https://docs.google.com/spreadsheets/d/1KhUx9v6UzLoMs7wfmFSEgiq2FWKiheWl2GfwdlVYZkA/edit
 * 2. Go to Extensions -> Apps Script.
 * 3. Delete any sample code and paste this file in full.
 * 4. In Apps Script: Project Settings -> Script Properties -> Add script property:
 *      Key:   WEBHOOK_SECRET
 *      Value: <paste the secret token provided during setup>
 * 5. Click Deploy -> New deployment -> Type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the generated Web App URL (https://script.google.com/macros/s/.../exec)
 *    and save it in Cloudflare Workers:
 *      npx wrangler secret put GOOGLE_SHEETS_WEBHOOK_URL
 */

const SHEET_NAME = "Demandes";

const STATUS_LABELS = {
  new: "Nouveau",
  contacted: "Contacté",
  quoted: "Devis envoyé",
  won: "Gagné",
  archived: "Archivé",
};

function safeCell(val) {
  var s = String(val || "");
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty("WEBHOOK_SECRET") || "";
    const payload = JSON.parse(e.postData.contents || "{}");

    if (expectedSecret && payload.secret !== expectedSecret) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    const rows = Array.isArray(payload.rows) ? payload.rows : [payload];
    const existingRefs = new Set();
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      const colA = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      colA.forEach(function (r) {
        if (r[0]) existingRefs.add(String(r[0]));
      });
    }

    let appended = 0;
    rows.forEach(function (item) {
      const ref = String(item.reference_id || item.referenceId || "");
      if (!ref || existingRefs.has(ref)) return;

      sheet.appendRow([
        ref,
        item.created_at || new Date().toISOString(),
        safeCell(item.name),
        safeCell(item.company),
        safeCell(item.phone),
        safeCell(item.role),
        safeCell(item.region),
        safeCell(item.product),
        safeCell(item.tonnage),
        safeCell(item.message),
        (item.lang || "fr").toUpperCase(),
        STATUS_LABELS[item.status] || "Nouveau",
        safeCell(item.notes),
      ]);
      existingRefs.add(ref);
      appended++;
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, appended: appended })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

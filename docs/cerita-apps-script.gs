// Google Apps Script (Extensions > Apps Script dari Google Sheet "Ayat Pilihan - Cerita Pengguna").
// Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
// SECRET harus sama dengan env CERITA_WEBHOOK_SECRET di Vercel.
const SECRET = 'GANTI_DENGAN_SECRET';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return ContentService.createTextOutput('forbidden');
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['Waktu', 'Ayat', 'Perasaan', 'Cerita', 'Bagian ayat', 'Anonim', 'Boleh dibagikan IG']);
  sh.appendRow([d.waktu, d.ayat, d.perasaan, d.cerita, d.bagian, d.anonim ? 'ya' : 'tidak', d.bolehDibagikanIG ? 'ya' : 'tidak']);
  return ContentService.createTextOutput('ok');
}

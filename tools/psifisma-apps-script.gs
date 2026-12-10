/**
 * Υπογραφές για τα ψηφίσματα του smtm.gr (σελίδες /psifisma/<slug>/).
 *
 * Τρέχει στον λογαριασμό Google του Σωματείου, μέσα σε ένα Google Sheet:
 *   Επεκτάσεις → Apps Script → επικόλληση αυτού του κώδικα → Αποθήκευση.
 *   Μία φορά: επιλογή της συνάρτησης «setup» και Εκτέλεση (ζητά άδεια).
 *   Ανάπτυξη → Νέα ανάπτυξη → Εφαρμογή ιστού: Εκτέλεση ως «Εγώ»,
 *   Πρόσβαση «Οποιοσδήποτε». Η διεύθυνση …/exec μπαίνει στο src/data/psifisma.ts.
 *
 * Κάθε υπογραφή γίνεται μια γραμμή στο φύλλο «Υπογραφές». Η εικόνα (υπογραφή ή
 * σφραγίδα) σώζεται στον φάκελο Drive «Ψηφίσματα smtm.gr - υπογραφές».
 * Στη σελίδα φαίνονται ΜΟΝΟ οι γραμμές με τσεκαρισμένη τη στήλη «Δημοσίευση».
 * Το email δεν βγαίνει ποτέ προς τα έξω.
 */

var SHEET = 'Υπογραφές';
var FOLDER = 'Ψηφίσματα smtm.gr - υπογραφές';
var HEAD = ['Δημοσίευση', 'Ώρα', 'Ψήφισμα', 'Ως', 'Όνομα', 'Ιδιότητα', 'Email', 'Εικόνα', 'Αρχείο'];
var TYPES = { atomo: 'Άτομο', somateio: 'Σωματείο', foreas: 'Φορέας' };
var TYPE_KEY = { 'Άτομο': 'atomo', 'Σωματείο': 'somateio', 'Φορέας': 'foreas' };

function setup() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET, 0);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
  sh.setFrozenRows(1);
  // Τα κουτάκια «Δημοσίευση» μπαίνουν μόνο στις γραμμές με υπογραφή (doPost). Κουτάκια σε
  // όλη τη στήλη κάνουν το φύλλο να φαίνεται γεμάτο και οι υπογραφές πάνε στη γραμμή 1001.
  sh.setColumnWidth(5, 220); sh.setColumnWidth(7, 220);
  folder_();
  DriveApp.getRootFolder(); // ζητά την άδεια για το Drive
}

// Οι γραμμές με υπογραφή: όσες έχουν ώρα στη στήλη B. Τα κουτάκια μόνα τους δεν μετράνε.
function rows_(sh) {
  var n = sh.getMaxRows() - 1;
  return n > 0 ? sh.getRange(2, 1, n, HEAD.length).getValues() : [];
}

// Η πρώτη κενή γραμμή (χωρίς ώρα), αλλιώς μία καινούργια στο τέλος
function nextRow_(sh, rows) {
  for (var i = 0; i < rows.length; i++) if (rows[i][1] === '' || rows[i][1] === null) return i + 2;
  sh.insertRowAfter(sh.getMaxRows());
  return sh.getMaxRows();
}

function folder_() {
  var it = DriveApp.getFoldersByName(FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// GET …/exec?action=list&slug=geomeletitiki → { items: [{type, name, role, img}] }
function doGet(e) {
  var slug = String((e.parameter && e.parameter.slug) || '');
  var key = 'list:' + slug, cache = CacheService.getScriptCache(), hit = cache.get(key);
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET), items = [];
  rows_(sh).forEach(function (r) {
    if (r[0] !== true || r[1] === '') return;
    if (slug && r[2] !== slug) return;
    items.push({ type: TYPE_KEY[r[3]] || 'atomo', name: String(r[4]), role: String(r[5]), img: String(r[7]) });
  });
  // πρώτα σωματεία και φορείς, μετά τα άτομα, με τη σειρά που υπέγραψαν
  items.sort(function (a, b) { return (a.type === 'atomo') - (b.type === 'atomo'); });
  var json = JSON.stringify({ items: items });
  if (json.length < 90000) cache.put(key, json, 60);
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

// POST (text/plain, JSON): {action:'sign', slug, type, name, role, email, sig, hp}
function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'json' }); }
  if (d.hp) return out_({ ok: true }); // παγίδα για bots: κάνουμε πως πέρασε
  var name = String(d.name || '').trim().slice(0, 140);
  var role = String(d.role || '').trim().slice(0, 120);
  var email = String(d.email || '').trim().toLowerCase().slice(0, 160);
  var slug = String(d.slug || '').replace(/[^a-z0-9-]/g, '').slice(0, 60);
  var type = TYPES[d.type] ? d.type : 'atomo';
  var sig = String(d.sig || '');
  if (!name || !slug || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out_({ ok: false, error: 'fields' });
  var m = sig.match(/^data:image\/(png|jpeg);base64,([A-Za-z0-9+\/=]+)$/);
  if (!m || m[2].length > 1500000) return out_({ ok: false, error: 'sig' });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
    var rows = rows_(sh);
    // ίδιο email στο ίδιο ψήφισμα: δεν γράφεται δεύτερη φορά
    for (var i = 0; i < rows.length; i++) if (rows[i][2] === slug && String(rows[i][6]).toLowerCase() === email) return out_({ ok: true, dup: true, img: String(rows[i][7]) });
    var ext = m[1] === 'png' ? 'png' : 'jpg';
    var blob = Utilities.newBlob(Utilities.base64Decode(m[2]), 'image/' + m[1], slug + '-' + Date.now() + '.' + ext);
    var file = folder_().createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    var img = 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w600';
    var row = nextRow_(sh, rows);
    sh.getRange(row, 1).insertCheckboxes();
    sh.getRange(row, 1, 1, HEAD.length).setValues([[false, new Date(), slug, TYPES[type], name, role, email, img, file.getUrl()]]);
  } finally {
    lock.releaseLock();
  }
  return out_({ ok: true, img: img });
}

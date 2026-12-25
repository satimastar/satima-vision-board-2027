// วางโค้ดนี้ใน Apps Script ของชีต "SATIMA Vision Board 2027 - ข้อมูลผู้เล่น"
const TAB = {
  'คำตอบ': ['เวลาเข้าเล่น', 'เวลาที่เซฟ', 'เล่นนาน (นาที)', 'ชื่อคนตั้งเป้าหมาย', 'อีเมล', 'กิจกรรม', 'หัวข้อ', 'แพลตฟอร์มที่เซฟ', 'สถานที่ที่เลือก (เรียงลำดับ)', 'จำนวนสถานที่', 'ข้อความ', 'สไตล์ / สี', 'จำนวนรูปที่ใส่', 'โอกาสทำบุญที่สนใจ', 'ยินยอมเก็บข้อมูล', 'ยินยอมรับข่าวสาร', 'รหัสการเล่น'],
  'สถานที่ที่เลือก': ['เวลาที่เซฟ', 'รหัสการเล่น', 'ลำดับ', 'สถานที่', 'จังหวัด / ประเทศ', 'ภาค / โซน', 'หัวข้อ'],
  'เข้าเล่น': ['เวลาเข้าเล่น', 'รหัสการเล่น']
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Vision Board 2027 | สติมา')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// รับข้อมูลจากเว็บที่วางไว้ที่อื่น เช่น GitHub Pages
function doPost(e) {
  let out;
  try {
    const q = JSON.parse(e.postData.contents);
    if (q.fn === 'visit') logVisit(q.d);
    else if (q.fn === 'save') saveResponse(q.d);
    else throw new Error('คำสั่งไม่ถูกต้อง');
    out = { ok: true };
  } catch (err) {
    out = { ok: false, error: String(err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// กดรันฟังก์ชันนี้ 1 ครั้งตอนติดตั้ง เพื่ออนุญาตสิทธิ์
function setup() {
  SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone('Asia/Bangkok');
  Object.keys(TAB).forEach(tab_);
}

// บันทึกเวลาทุกครั้งที่มีคนเปิดเว็บ ไม่มีชื่อหรืออีเมล
function logVisit(sid) {
  append_('เข้าเล่น', [[new Date(), clean_(sid, 24)]]);
}

function saveResponse(d) {
  const name = clean_(d.name, 40), email = clean_(d.email, 120), sid = clean_(d.sid, 24);
  if (!name) throw new Error('ยังไม่ได้ใส่ชื่อ');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error('อีเมลไม่ถูกต้อง');
  if (d.consent !== true) throw new Error('ยังไม่ได้ให้ความยินยอม');
  const now = new Date();
  let start = new Date(Number(d.start));
  if (!(start <= now) || now - start > 864e5) start = now;
  const places = (Array.isArray(d.places) ? d.places : []).slice(0, 10).map(function (p) {
    return [clean_(p.n, 80), clean_(p.p, 40), clean_(p.z, 40), clean_(p.t, 40)];
  });
  append_('คำตอบ', [[
    start, now, Math.round((now - start) / 6000) / 10, name, email,
    clean_(d.activity, 60), clean_(d.topic, 160), clean_(d.platform, 40),
    places.map(function (p, i) { return (i + 1) + '. ' + p[0]; }).join('\n'), places.length,
    clean_(d.message, 120), clean_(d.style, 40), Number(d.photos) || 0, clean_(d.occasions, 200),
    'ยินยอม', d.news === true ? 'ยินยอม' : 'ไม่รับ', sid
  ]]);
  if (places.length) append_('สถานที่ที่เลือก', places.map(function (p, i) { return [now, sid, i + 1].concat(p); }));
  return 'ok';
}

function append_(name, rows) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = tab_(name), r = s.getLastRow() + 1;
    if (r + rows.length - 1 > s.getMaxRows()) s.insertRowsAfter(s.getMaxRows(), 500);
    s.getRange(r, 1, rows.length, rows[0].length).setValues(rows);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function tab_(name) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let s = book.getSheetByName(name);
  if (s && s.getLastRow() > 0 && s.getRange(1, 1).getValue() !== TAB[name][0]) {
    s.setName(name + ' (เก่า ' + Date.now() + ')');
    s = null;
  }
  if (!s) s = book.insertSheet(name);
  if (s.getLastRow() === 0) {
    s.getRange(1, 1, 1, TAB[name].length).setValues([TAB[name]]).setFontWeight('bold').setBackground('#14385E').setFontColor('#FFFFFF');
    s.setFrozenRows(1);
  }
  return s;
}

// กันข้อความที่ขึ้นต้นด้วย = + - @ ไม่ให้กลายเป็นสูตรในชีต
function clean_(v, max) {
  const t = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

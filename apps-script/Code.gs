// วางโค้ดนี้ใน Apps Script ของชีต "SATIMA Vision Board 2027 - ข้อมูลผู้เล่น"
const TAB = {
  'คำตอบ': ['เวลาเข้าเล่น', 'เวลาที่เซฟ', 'เล่นนาน (นาที)', 'ชื่อคนตั้งเป้าหมาย', 'อีเมล', 'กิจกรรม', 'หัวข้อ', 'แพลตฟอร์มที่เซฟ', 'สถานที่ที่เลือก (เรียงลำดับ)', 'จำนวนสถานที่', 'ข้อความ', 'สไตล์ / สี', 'จำนวนรูปที่ใส่', 'โอกาสทำบุญที่สนใจ', 'ยินยอมเก็บข้อมูล', 'ยินยอมรับข่าวสาร', 'รหัสการเล่น', 'สถานะอีเมล', 'คำบนรูป'],
  'สถานที่ที่เลือก': ['เวลาที่เซฟ', 'รหัสการเล่น', 'ลำดับ', 'สถานที่', 'จังหวัด / ประเทศ', 'ภาค / โซน', 'หัวข้อ'],
  'เข้าเล่น': ['เวลาเข้าเล่น', 'รหัสการเล่น'],
  'เลือกบทสวด': ['เวลา', 'รหัสการเล่น', 'บทสวด', 'วิธีเลือก', 'การกระทำ']
};

const SITE = 'https://satimastar.github.io/satima-vision-board-2027/';
const NAMO = 'นะโม ตัสสะ ภะคะวะโต อะระหะโต สัมมาสัมพุทธัสสะ';
// ตัวบทอ้างอิงจากเว็บไซต์วัดท่าซุง ชื่อต้องตรงกับบนหน้าเว็บ
const PRAY = {
  "คาถาเงินล้าน": {"w": "ตั้งต้นใหม่ เรื่องงานและเงิน", "at": 1, "r": "สวด ๙ จบ ว่าให้ครบทั้งบท", "t": ["สัมปจิตฉามิ", "นาสังสิโม", "พรหมา จะ มหาเทวา สัพเพยักขา ปะรายันติ", "พรหมา จะ มหาเทวา อภิลาภา ภะวันตุ เม", "มหาปุญโญ มหาลาโภ ภะวันตุ เม", "มิเตพาหุหะติ", "พุทธะมะอะอุ นะโมพุทธายะ", "วิระทะโย วิระโคนายัง วิระหิงสา", "วิระทาสี วิระทาสา วิระอิตถิโย", "พุทธัสสะ มานีมามะ พุทธัสสะ สวาโหม", "สัมปติจฉามิ", "เพ็ง ๆ พา ๆ หา ๆ ฤๅ ๆ"]},
  "คาถาเรียกจิตตนเอง": {"w": "วันที่ใจฟุ้งซ่าน", "at": 1, "r": "ว่าไปพร้อมลมหายใจเข้าออก ตามสบาย", "t": ["อิติ สัมมาสัมพุทธัสสะ", "มะมะ จิตตัง"]},
  "คาถาป้องกันอันตราย": {"w": "ก่อนออกจากบ้าน", "at": 1, "r": "ภาวนาในใจก่อนก้าวออกจากบ้าน", "t": ["รูปพระพุทโธ โหหิ"]},
  "คาถาอาราธนาพระเครื่อง": {"w": "เมื่อห้อยพระติดตัว", "at": 1, "r": "ยกพระขึ้นพนมมือ ว่า ๓ จบ", "t": ["อิทธิฤทธิ พุทธะนิมิตตัง", "ขอเดชะเดชัง ขอเดชเดชะ", "จงมาเป็นที่พึ่งของ มะอะอุ", "ณ กาลบัดนี้เถิด"]},
  "คาถาปราโมทย์": {"w": "อยากให้ใจแจ่มใส", "at": 0, "r": "จับลมหายใจเข้าออก แล้วภาวนาซ้ำ", "t": ["ปราโมทย์"]},
  "คำขอขมาพระรัตนตรัย": {"w": "อยากเริ่มใหม่ด้วยใจเบา", "at": 1, "r": "สวดก่อนเริ่มบทอื่น หรือก่อนนอน", "t": ["สัพพัง อะปะราธัง ขะมะถะ เม ภันเต", "อุกาสะ ทวารัตตะเยนะ กะตัง", "สัพพัง อะปะราธัง ขะมะถะ เม ภันเต", "อุกาสะ ขะมามิ ภันเต"]},
  "คำอุทิศส่วนกุศล": {"w": "คิดถึงคนที่จากไป", "at": 0, "r": "ว่าหลังทำบุญหรือสวดมนต์เสร็จ", "t": ["อิทัง ปุญญะผะลัง", "ขออุทิศส่วนกุศลนี้", "ให้แก่ท่านทั้งหลายที่ล่วงลับไปแล้ว", "ที่เสวยความสุขอยู่ก็ดี เสวยความทุกข์อยู่ก็ดี", "เป็นญาติก็ดี มิใช่ญาติก็ดี", "ขอท่านทั้งหลายจงโมทนาส่วนกุศลนี้", "พึงได้รับประโยชน์ ความสุข", "เช่นเดียวกับข้าพเจ้าจะพึงได้รับ", "ณ กาลบัดเดี๋ยวนี้เถิด"]}
};
const LINE_URL = 'https://line.me/R/ti/p/@satima24';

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
    out = {};
    if (q.fn === 'visit') out = logVisit(q.d);
    else if (q.fn === 'pick') out = logPick(q.d);
    else if (q.fn === 'save') out = saveResponse(q.d);
    else throw new Error('คำสั่งไม่ถูกต้อง');
    out.ok = true;
  } catch (err) {
    out = { ok: false, error: String(err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// กดรันฟังก์ชันนี้ 1 ครั้งตอนติดตั้ง เพื่ออนุญาตสิทธิ์
function setup() {
  SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone('Asia/Bangkok');
  Object.keys(TAB).forEach(tab_);
  MailApp.getRemainingDailyQuota();
  if (!ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'sendPending'; })) {
    ScriptApp.newTrigger('sendPending').timeBased().everyHours(1).create();
  }
}

// บันทึกเวลาทุกครั้งที่มีคนเปิดเว็บ ไม่มีชื่อหรืออีเมล
function logVisit(sid) {
  append_('เข้าเล่น', [[new Date(), clean_(sid, 24)]]);
  return { mail: true, pray: true };
}

// บันทึกทุกครั้งที่กดเปิดอ่านหรือกดโหลดบทสวด ไม่มีชื่อหรืออีเมล
function logPick(d) {
  if (!PRAY[d.topic]) throw new Error('ไม่พบบทสวด');
  append_('เลือกบทสวด', [[new Date(), clean_(d.sid, 24), d.topic, d.how === 'ระฆังเลือกให้' ? 'ระฆังเลือกให้' : 'เลือกเอง', d.act === 'กดโหลด' ? 'กดโหลด' : 'เปิดอ่าน']]);
  return {};
}

function saveResponse(d) {
  const name = clean_(d.name, 40), email = clean_(d.email, 120), sid = clean_(d.sid, 24);
  if (!name) throw new Error('ยังไม่ได้ใส่ชื่อ');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error('อีเมลไม่ถูกต้อง');
  if (d.consent !== true) throw new Error('ยังไม่ได้ให้ความยินยอม');
  if (d.activity === 'รับบทสวดมนต์' && !PRAY[d.topic]) throw new Error('ไม่พบบทสวด');
  const now = new Date();
  let start = new Date(Number(d.start));
  if (!(start <= now) || now - start > 864e5) start = now;
  const places = (Array.isArray(d.places) ? d.places : []).slice(0, 10).map(function (p) {
    return [clean_(p.n, 80), clean_(p.p, 40), clean_(p.z, 40), clean_(p.t, 40)];
  });
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 8).map(function (x) { return clean_(x, 24); }).filter(String);
  const row = [
    start, now, Math.round((now - start) / 6000) / 10, name, email,
    clean_(d.activity, 60), clean_(d.topic, 160), clean_(d.platform, 40),
    places.map(function (p, i) { return (i + 1) + '. ' + p[0]; }).join('\n'), places.length,
    clean_(d.message, 120), clean_(d.style, 40), Number(d.photos) || 0, clean_(d.occasions, 200),
    'ยินยอม', 'ไม่ได้ขอ', sid, 'รอส่ง', items.join('\n')
  ];
  const at = append_('คำตอบ', [row]);
  if (places.length) append_('สถานที่ที่เลือก', places.map(function (p, i) { return [now, sid, i + 1].concat(p); }));
  return { ok: true, mail: deliver_(at, row, places) };
}

function append_(name, rows) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = tab_(name), r = s.getLastRow() + 1;
    if (r + rows.length - 1 > s.getMaxRows()) s.insertRowsAfter(s.getMaxRows(), 500);
    s.getRange(r, 1, rows.length, rows[0].length).setValues(rows);
    SpreadsheetApp.flush();
    return r;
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
  if (s.getMaxColumns() < TAB[name].length) s.insertColumnsAfter(s.getMaxColumns(), TAB[name].length - s.getMaxColumns());
  if (s.getLastColumn() < TAB[name].length) {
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

// ---------- อีเมลสรุป ----------

// คืนค่า sent, queued หรือ skip แล้วจดสถานะไว้ในคอลัมน์ "สถานะอีเมล"
function deliver_(at, row, places) {
  const cache = CacheService.getScriptCache(), key = 'm' + Utilities.base64EncodeWebSafe(row[4].toLowerCase()).slice(0, 200);
  const times = Number(cache.get(key) || 0);
  let state = 'รอส่ง', result = 'queued';
  try {
    if (times >= 3) { state = 'ไม่ส่ง (เกิน 3 ครั้ง)'; result = 'skip'; }
    else if (MailApp.getRemainingDailyQuota() > 0) {
      const m = buildMail_(row, places);
      MailApp.sendEmail({ to: row[4], subject: m.subject, body: m.text, htmlBody: m.html, name: 'สติมา SATIMA' });
      cache.put(key, String(times + 1), 21600);
      state = 'ส่งแล้ว'; result = 'sent';
    }
  } catch (err) {
    state = 'ส่งไม่สำเร็จ'; result = 'skip';
  }
  tab_('คำตอบ').getRange(at, 18).setValue(state);
  return result;
}

// รันเองทุกชั่วโมง ส่งฉบับที่ค้างเพราะโควตาของวันเต็ม
function sendPending() {
  const s = tab_('คำตอบ'), n = s.getLastRow() - 1;
  if (n < 1) return;
  const rows = s.getRange(2, 1, n, 19).getValues();
  let all = null;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][17] !== 'รอส่ง' || Date.now() - new Date(rows[i][1]) < 12e4) continue;
    if (MailApp.getRemainingDailyQuota() < 1) return;
    if (!all) {
      const p = tab_('สถานที่ที่เลือก');
      all = p.getLastRow() > 1 ? p.getRange(2, 1, p.getLastRow() - 1, 7).getValues() : [];
    }
    const t = +new Date(rows[i][1]);
    const mine = all.filter(function (x) { return x[1] === rows[i][16] && Math.abs(new Date(x[0]) - t) < 2000; }).map(function (x) { return x.slice(3); });
    deliver_(i + 2, rows[i], mine);
  }
}

function esc_(v) {
  return String(v).replace(/^'(?=[=+\-@])/, '').replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
}

// กันคนใช้เว็บส่งลิงก์แปลกปลอมไปหาคนอื่นผ่านอีเมลของแบรนด์
function safe_(v) {
  const t = String(v == null ? '' : v);
  return /https?:|www\.|\/\/|\w\.(com|net|org|co|th|io|me|ly|xyz|link|shop|site|app)\b/i.test(t) ? '' : t;
}

// ชื่อย่อบนเว็บบางชื่อค้นในแผนที่ไม่เจอ จึงแปลงเป็นชื่อเต็มก่อน
function mapQuery_(name, prov, topic) {
  let n = name;
  if (topic === 'บ้านพักคนชรา') {
    const full = 'ศูนย์พัฒนาการจัดสวัสดิการสังคมผู้สูงอายุ';
    if (n.indexOf('ศูนย์ฯ ผู้สูงอายุ') === 0) n = n.replace('ศูนย์ฯ ผู้สูงอายุ', full + 'จังหวัด');
    else if (['บ้านบางแค', 'บ้านธรรมปกรณ์', 'บ้านบุรีรัมย์', 'บ้านบางละมุง', 'บ้านทักษิณ'].indexOf(n) >= 0) n = full + n;
    else if (n.indexOf('บ้าน') === 0) n = 'สถานสงเคราะห์คนชรา' + n;
  }
  return encodeURIComponent((n + (prov && n.indexOf(prov) < 0 ? ' ' + prov : '')).trim());
}

function buildMail_(row, places) {
  const pray = row[5] === 'รับบทสวดมนต์' ? PRAY[row[6]] : null, merit = !pray && row[5] !== 'Vision Board', who = safe_(row[3]) || 'คุณ', hi = who === 'คุณ' ? 'คุณ' : 'คุณ' + who;
  const list = pray ? [] : merit
    ? places.map(function (p) { return [safe_(p[0]), [safe_(p[1]), p[3]].filter(String).join(' · '), p[2] === 'ออนไลน์' || p[3] === 'ทำบุญออนไลน์' ? '' : mapQuery_(safe_(p[0]), safe_(p[1]), p[3])]; })
    : String(row[18] || '').split('\n').map(function (x) { return [safe_(x), '', '']; });
  const items = list.filter(function (x) { return x[0]; });
  const word = pray ? '' : safe_(merit ? row[10] : String(row[10]).split(' / ').slice(1).join(' / '));
  const title = pray ? 'บทสวดประจำใจของ' + hi : merit ? 'ที่ที่' + hi + 'อยากไปทำบุญ' : 'ปี 2027 ของ' + hi;
  const lead = pray ? 'เก็บเมลนี้ไว้ เปิดสวดตามได้ทุกเมื่อที่ใจต้องการ' : merit ? 'กดนำทางที่แต่ละที่ได้เลย เก็บเมลนี้ไว้ใช้วันเดินทาง' : 'โฟกัสเรื่อง' + row[6] + ' และนี่คือสิ่งที่ตั้งใจไว้';
  const cta = pray
    ? ['ให้การสวดมนต์เป็นจุดเริ่มของการให้', 'ถ้าอยากทำบุญต่อ สติมาช่วยเตรียมชุดสังฆทาน ผ้าไตร และพวงมาลัยให้ได้', 'คุยกับสติมาทาง LINE']
    : merit
    ? ['พร้อมไปที่แรกเมื่อไหร่ ทักสติมาได้เลย', 'ชุดสังฆทาน ผ้าไตร และพวงมาลัย เราช่วยเตรียมให้เหมาะกับที่ที่คุณจะไป', 'ให้สติมาช่วยเตรียมของ']
    : ['เริ่มปีใหม่ด้วยการให้เล็ก ๆ สักครั้ง', 'ถ้าอยากทำบุญปีใหม่หรือวันเกิด สติมาช่วยจัดชุดให้ตั้งแต่ต้นจนพร้อมถวาย', 'คุยกับสติมาทาง LINE'];
  const F = "font-family:Prompt,'Noto Sans Thai',Tahoma,sans-serif;", S = "font-family:Tinos,'Times New Roman',serif;";
  const MAP = 'https://www.google.com/maps/search/?api=1&query=', NAV = 'https://www.google.com/maps/dir/?api=1&destination=';
  const facts = [
    ['ชื่อ', who === 'คุณ' ? '' : who],
    [pray ? 'บทสวดที่เลือก' : merit ? 'หัวข้อที่เลือก' : 'เรื่องที่โฟกัส', row[6]],
    ['เหมาะกับ', pray ? pray.w : ''],
    ['วิธีสวด', pray ? pray.r : ''],
    [merit ? 'จำนวนสถานที่' : 'สิ่งที่ตั้งใจ', items.length ? items.length + (merit ? ' ที่' : ' ข้อ') : ''],
    ['ช่วงที่อยากทำบุญ', row[13]],
    ['ข้อความถึงตัวเอง', word]
  ].filter(function (f) { return f[1]; });
  const bullets = facts.map(function (f) {
    return '<tr><td width="18" valign="top" style="padding:4px 0;color:#BC264B;font-size:18px;line-height:1.5">&bull;</td><td style="padding:4px 0;font-size:16px;line-height:1.6;color:#14385E;' + F + '"><span style="color:#4A6078">' + f[0] + ':</span> ' + esc_(f[1]) + '</td></tr>';
  }).join('');
  const verse = pray ? (pray.at ? ['ตั้งนะโม ๓ จบ', NAMO] : []).concat(pray.t) : [];
  const rows = pray ? verse.map(function (x, i) {
    const lead2 = pray.at && i < 2;
    return '<tr><td align="center" style="padding:' + (lead2 ? '4px 0' : '12px 0') + ';' + (lead2 ? '' : 'border-bottom:1px solid #EFE7D6;') + 'color:' + (lead2 ? '#4A6078' : '#14385E') + ';font-size:' + (lead2 ? 16 : 21) + 'px;line-height:1.7;' + F + '">' + esc_(x).replace(/ ๆ/g, '&nbsp;ๆ').split(' ').map(function (w) { return '<span style="white-space:nowrap">' + w + '</span>'; }).join(' ') + '</td></tr>';
  }).join('') : items.map(function (x, i) {
    return '<tr><td width="52" valign="top" style="padding:12px 0;border-bottom:1px solid #EFE7D6"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="36" height="36" align="center" bgcolor="' + (i ? '#14385E' : '#BC264B') + '" style="border-radius:18px;color:#ffffff;font-size:18px;font-weight:bold;' + S + '">' + (i + 1) + '</td></tr></table></td>' +
      '<td style="padding:12px 0;border-bottom:1px solid #EFE7D6;color:#14385E;font-size:17px;line-height:1.5;' + F + '"><b style="font-weight:500">' + (x[2] ? '<a href="' + MAP + x[2] + '" style="color:#14385E;text-decoration:underline">' + esc_(x[0]) + '</a>' : esc_(x[0])) + '</b>' + (x[1] ? '<br><span style="font-size:14px;color:#4A6078">' + esc_(x[1]) + '</span>' : '') +
      (x[2] ? '<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:8px"><tr><td bgcolor="#14385E" style="border-radius:20px"><a href="' + NAV + x[2] + '" style="display:inline-block;padding:8px 20px;font-size:14px;color:#ffffff;text-decoration:none;' + F + '">นำทาง</a></td><td width="8"></td><td style="border-radius:20px;border:1px solid #14385E"><a href="' + MAP + x[2] + '" style="display:inline-block;padding:7px 18px;font-size:14px;color:#14385E;text-decoration:none;' + F + '">ดูแผนที่</a></td></tr></table>' : '') + '</td></tr>';
  }).join('');
  const html = '<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><style>@import url("https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500&family=Tinos:wght@400;700&display=swap");</style></head>' +
    '<body style="margin:0;padding:0;background:#F8F3E7"><div style="display:none;max-height:0;overflow:hidden">' + esc_(lead) + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#F8F3E7"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFDF8;border:1px solid #E3D8C3">' +
    '<tr><td align="center" style="padding:28px 24px 20px"><img src="' + SITE + 'email/logo.png" width="130" alt="สติมา SATIMA" style="display:block;border:0"></td></tr>' +
    '<tr><td bgcolor="#F8F3E7"><img src="' + SITE + 'email/garlands.jpg" width="600" alt="มาลาของสติมา" style="display:block;width:100%;height:auto;border:0"></td></tr>' +
    '<tr><td height="10" bgcolor="#14385E" style="font-size:0;line-height:0">&nbsp;</td></tr>' +
    '<tr><td style="padding:32px 32px 8px;color:#14385E;' + F + '"><h1 style="margin:0;font-size:27px;line-height:1.35;font-weight:400">' + esc_(title) + '</h1><p style="margin:10px 0 0;font-size:16px;line-height:1.7;color:#4A6078">' + esc_(lead) + '</p></td></tr>' +
    '<tr><td style="padding:16px 32px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#F8F3E7"><tr><td style="padding:14px 20px"><table role="presentation" cellpadding="0" cellspacing="0">' + bullets + '</table></td></tr></table></td></tr>' +
    '<tr><td style="padding:22px 32px 0;color:#14385E;font-size:20px;' + F + '">' + (pray ? esc_(row[6]) : merit ? 'ที่ที่เลือกไว้ เรียงตามลำดับ' : 'สิ่งที่อยู่บนบอร์ด') + '</td></tr>' +
    '<tr><td style="padding:6px 32px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + rows + '</table></td></tr>' +
    '<tr><td align="center" style="padding:16px 32px 30px;' + F + '"><a href="' + SITE + '" style="color:#14385E;font-size:15px">' + (pray ? 'เลือกบทสวดอื่น' : 'กลับไปทำอีกใบ') + '</a></td></tr>' +
    '<tr><td align="center" bgcolor="#14385E" style="padding:34px 28px;color:#ffffff;' + F + '"><p style="margin:0;font-size:22px;line-height:1.45">' + cta[0] + '</p><p style="margin:10px 0 22px;font-size:15px;line-height:1.7;color:#DFE7EE">' + cta[1] + '</p>' +
    '<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#F6C873" style="border-radius:30px"><a href="' + LINE_URL + '" style="display:inline-block;padding:14px 32px;color:#14385E;font-size:17px;font-weight:500;text-decoration:none;' + F + '">' + cta[2] + '</a></td></tr></table>' +
    '<p style="margin:18px 0 0;font-size:14px;color:#DFE7EE">LINE @satima24 &nbsp; โทร 064-553-9516</p></td></tr></table>' +
    '<p style="max-width:560px;margin:18px auto 0;font-size:12px;line-height:1.7;color:#4A6078;' + F + '">คุณได้รับอีเมลนี้เพราะมีการกรอกอีเมลนี้ในกิจกรรม Vision Board 2027 ของสติมา ถ้าไม่ใช่คุณ หรืออยากให้ลบข้อมูล ตอบกลับอีเมลนี้ได้เลย</p></td></tr></table></body></html>';
  const text = title + '\n' + lead + '\n\n' + facts.map(function (f) { return '• ' + f[0] + ': ' + f[1]; }).join('\n') + '\n\n' +
    verse.join('\n') + items.map(function (x, i) { return (i + 1) + '. ' + x[0] + (x[1] ? ' (' + x[1] + ')' : '') + (x[2] ? '\n   นำทาง: ' + NAV + x[2] : ''); }).join('\n') + '\n\n' + cta[0] + '\n' + cta[1] + '\nLINE @satima24 ' + LINE_URL + '\nโทร 064-553-9516\n\nถ้าไม่ใช่คุณที่กรอกอีเมลนี้ หรืออยากให้ลบข้อมูล ตอบกลับอีเมลนี้ได้เลย';
  return { subject: (pray ? row[6] + ' บทสวดประจำใจของ' : merit ? 'สรุปที่ทำบุญปี 2027 ของ' : 'สรุป Vision Board 2027 ของ') + hi, html: html, text: text };
}

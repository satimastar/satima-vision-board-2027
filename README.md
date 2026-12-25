# SATIMA Vision Board 2027

เว็บกิจกรรมของสติมา มี 2 เมนู คือ Vision Board และ ปี 2027 อยากทำบุญที่ไหน

- `index.html` หน้าเว็บทั้งหมดในไฟล์เดียว เปิดผ่าน GitHub Pages ได้เลย
- `apps-script/Code.gs` โค้ดที่วางใน Google Apps Script เพื่อบันทึกข้อมูลลง Google Sheet

## เชื่อมกับ Google Sheet

ใส่ลิงก์ Web app ที่ลงท้ายด้วย `/exec` ในบรรทัด `const API='';` ของ `index.html`
ถ้ายังไม่ใส่ เว็บจะเล่นได้แต่ไม่บันทึกข้อมูล และจะขึ้นข้อความแจ้งก่อนกรอกอีเมล

ข้อมูลผู้เล่นเก็บใน Google Sheet ของเจ้าของเท่านั้น ห้ามนำไฟล์ข้อมูลลูกค้าขึ้น repository นี้

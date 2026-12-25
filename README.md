# SATIMA Vision Board 2027

เว็บกิจกรรมของสติมา มี 2 เมนู คือ Vision Board และ ปี 2027 อยากทำบุญที่ไหน

- `index.html` หน้าเว็บทั้งหมดในไฟล์เดียว เปิดผ่าน GitHub Pages ได้เลย
- `email/` ภาพที่ใช้ในอีเมลสรุป ห้ามลบ
- `apps-script/Code.gs` โค้ดที่วางใน Google Apps Script เพื่อบันทึกข้อมูลลง Google Sheet และส่งอีเมลสรุป

## เชื่อมกับ Google Sheet

ลิงก์ Web app ที่ลงท้ายด้วย `/exec` อยู่ในบรรทัด `const API=` ของ `index.html`
ถ้ายังไม่ใส่ เว็บจะเล่นได้แต่ไม่บันทึกข้อมูล และจะขึ้นข้อความแจ้งก่อนกรอกอีเมล

ข้อมูลผู้เล่นเก็บใน Google Sheet ของเจ้าของเท่านั้น ห้ามนำไฟล์ข้อมูลลูกค้าขึ้น repository นี้


## About Story

เมนูที่ 3 เนื้อหาจากไฟล์ SATIMA24.pdf ไม่แสดงราคา รูปอยู่ในโฟลเดอร์ `about/` ห้ามลบ

หมวด Showcase of Our Products ฝังจาก Canva (SATIMA24 Product Catalog) แก้ใน Canva แล้วหน้าเว็บเปลี่ยนตาม

## รับบทสวดมนต์

คาถา 7 บท ตัวบทอ้างอิงเว็บไซต์วัดท่าซุง ชื่อบทใน `index.html` และ `apps-script/Code.gs` ต้องตรงกัน

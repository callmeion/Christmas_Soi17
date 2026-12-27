# โหวตร้านแต่ง Christmas ตลาดซอย 17

## ติดตั้ง Supabase
1. สร้างโปรเจกต์ แล้ววาง `supabase.sql` ใน SQL Editor และกด Run
2. Authentication > ปิด "Allow new users to sign up"
3. Authentication > Users > Add user สร้างบัญชี admin และ judge (เลือก Auto Confirm)
4. รันคำสั่ง insert 2 บรรทัดท้าย `supabase.sql` (ลบ `--` และแก้อีเมล)
5. ใส่ Project URL และ Publishable/anon key ใน `config.js`

## ขึ้น GitHub Pages
อัปโหลดไฟล์ทั้งหมดไว้ที่ root ของ repository > Settings > Pages > Deploy from a branch > main / (root)

| หน้า | ไฟล์ | ใครใช้ |
|---|---|---|
| โหวต 1 คะแนน | index.html | ลูกค้า/แม่ค้า |
| โหวต 5 คะแนน | judge.html | กรรมการ (ล็อกอิน) |
| เพิ่ม/ลบร้าน ดูผล | admin.html | แอดมิน (ล็อกอิน) |
| ล้างคะแนน | reset.html | แอดมิน (ล็อกอิน) |

## วันใช้งาน
- ห้ามล็อกอิน admin/judge ค้างไว้บน iPad ของลูกค้า
- iPad ลูกค้า: ใช้ Guided Access เพื่อล็อกให้อยู่หน้าเดียว
- โหวตซ้ำได้ (ครั้งละ 1 คะแนน) และคนที่มีลิงก์ก็โหวตได้ จึงไม่ควรเผยแพร่ลิงก์
- ทดสอบแล้วกด Reset ก่อนเปิดโหวตจริง

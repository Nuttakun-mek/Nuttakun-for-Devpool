# Submission Guide

คู่มือนี้ใช้สำหรับนำโปรเจกต์ `Nuttakun-for-Devpool` ขึ้น GitHub และส่งงาน DevPool 2569

## Current Local Git Status

โปรเจกต์นี้ถูกตั้งค่าเป็น Git repository แล้ว และมี commit แรกเรียบร้อย

```text
branch: main
commit: Initial DevPool profile page
```

## 1. Create GitHub Public Repository

1. เปิด GitHub
2. กด New repository
3. ตั้งชื่อ repository:

```text
Nuttakun-for-Devpool
```

4. เลือก `Public`
5. ไม่ต้องติ๊กสร้าง README, .gitignore หรือ license เพราะโปรเจกต์มีไฟล์อยู่แล้ว
6. กด Create repository

## 2. Connect Local Repo to GitHub

หลังสร้าง repo แล้ว GitHub จะแสดง URL ประมาณนี้:

```text
https://github.com/<your-username>/Nuttakun-for-Devpool.git
```

ให้รันคำสั่งนี้ในโฟลเดอร์โปรเจกต์:

```bash
git remote add origin https://github.com/<your-username>/Nuttakun-for-Devpool.git
git push -u origin main
```

ถ้ามี remote อยู่แล้ว ให้ใช้:

```bash
git remote set-url origin https://github.com/<your-username>/Nuttakun-for-Devpool.git
git push -u origin main
```

## 3. Optional: Deploy with GitHub Pages

หลัง push ขึ้น GitHub แล้ว:

1. เข้า repository บน GitHub
2. ไปที่ Settings
3. ไปที่ Pages
4. เลือก Source เป็น `Deploy from a branch`
5. เลือก branch `main`
6. เลือก folder `/root`
7. กด Save

GitHub จะสร้างลิงก์เว็บให้ เช่น:

```text
https://<your-username>.github.io/Nuttakun-for-Devpool/
```

## 4. What to Submit

ส่งอย่างน้อย:

```text
GitHub repository URL
```

ถ้า deploy แล้ว ให้ส่งเพิ่ม:

```text
Live website URL
```

## 5. Final Check Before Submit

- เปิด `index.html` แล้วหน้าเว็บแสดงผลได้
- กด Open Customize Deck ได้
- กรอก Name, Department / Role, Why DevPool แล้ว profile เปลี่ยนทันที
- กด Enter ใน textarea แล้วข้อความขึ้นบรรทัดใหม่ได้
- ปรับ skill slider แล้ว radar chart เปลี่ยน
- กด Dark Mode / Light Mode ได้
- API คุณภาพอากาศแสดงข้อมูล หรือแสดง fallback ได้
- อ่าน `CODE_EXPLAIN.md` เพื่อเตรียมอธิบายโค้ดก่อนสัมภาษณ์

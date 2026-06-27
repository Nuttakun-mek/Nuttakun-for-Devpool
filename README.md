# Nuttakun-for-Devpool

เว็บแนะนำตัวสำหรับภารกิจ DevPool 2569 ในรูปแบบ 16-bit Cyberpunk / Retro-Tech Character Status Screen

## Concept

โปรเจกต์นี้ออกแบบให้หน้าแนะนำตัวดูเหมือนหน้าสถานะตัวละครในเกม โดยใช้ avatar แบบ pixel เป็นตัวแทนผู้สมัคร มี radar chart สำหรับแสดงศักยภาพ และมีข้อมูล profile อยู่ในการ์ดเดียวกันเพื่อให้อ่านง่ายและดูเป็นระบบ

แนวคิดหลักคือทำให้ profile ธรรมดากลายเป็นประสบการณ์ที่โต้ตอบได้ ผู้ใช้สามารถปรับข้อมูล ปรับสี avatar ปรับ skill และเห็นผลลัพธ์เปลี่ยนทันทีบนหน้าหลัก

## Key Features

- หน้า profile แบบการ์ดเดียว สไตล์ 16-bit Cyberpunk / Retro-Tech
- Pixel avatar ที่ปรับสีผม สีเสื้อ สี neon และสี headset ได้
- เปิด/ปิด glasses และ headset ได้
- Radar chart สำหรับแสดง skill และปรับค่าได้ผ่าน slider
- คะแนน skill แสดงใกล้หัวข้อบน radar chart โดยตรง
- Control Deck แบบเปิด/ซ่อนด้วย drawer เพื่อให้หน้าหลักดู clean
- หน้า desktop ถูกปรับ spacing และขนาด avatar/chart ให้พอดีกับความสูงจอมากที่สุด โดยยังเลื่อนหน้าได้ตามปกติ
- ข้อมูล profile เปลี่ยนตาม form ทันที
- ช่อง Name, Department / Role และ Why DevPool รองรับการกด Enter เพื่อขึ้นบรรทัดใหม่
- ดึงข้อมูลคุณภาพอากาศจาก Open-Meteo Air Quality API
- แสดง PM2.5 และ AQI เหนือ avatar
- บันทึกค่าล่าสุดด้วย localStorage
- ปุ่ม Random Build สำหรับสุ่ม avatar และ skill
- ปุ่ม Reset เพื่อกลับค่าเริ่มต้น
- รองรับ Light/Dark Mode
- Responsive layout สำหรับหน้าจอขนาดต่าง ๆ

## Main Interactions

1. กรอกชื่อ บทบาท และเหตุผลที่อยากเข้า DevPool แล้วข้อมูลบน profile จะเปลี่ยนทันที
2. กด Enter ในช่อง Name, Department / Role หรือ Why DevPool เพื่อแยกข้อมูลคนละบรรทัด เช่น ชื่อไทย/ชื่ออังกฤษ หรือฝ่าย/แผนก/งาน
3. ปรับสี avatar ผ่าน color picker
4. เปิดหรือซ่อน glasses/headset ผ่าน checkbox
5. ปรับ skill slider แล้ว radar chart จะวาดใหม่ทันที
6. กด Open Customize Deck เพื่อเปิดส่วนปรับแต่ง และกด Hide เพื่อซ่อน
7. กด Random Build เพื่อสุ่ม class, สี avatar, accessory และ skill
8. กด Reset เพื่อกลับไปยังค่าเริ่มต้น
9. กด Dark Mode / Light Mode เพื่อเปลี่ยน theme

## Tech Stack

- HTML
- CSS
- JavaScript
- Canvas API
- Fetch API
- localStorage
- Open-Meteo Air Quality API
- Google Fonts: Chakra Petch

## File Structure

```text
Nuttakun-for-Devpool/
├── index.html
├── style.css
├── script.js
├── README.md
├── CODE_EXPLAIN.md
└── SUBMISSION_GUIDE.md
```

## How to Run

เปิดไฟล์ `index.html` ด้วย browser ได้ทันที ไม่ต้องรัน local server

## What I Learned

- การวางโครงสร้างหน้าเว็บด้วย HTML
- การออกแบบ responsive layout ด้วย CSS Grid และ Flexbox
- การสร้าง pixel-style avatar ด้วย SVG และ CSS variables
- การวาด radar chart ด้วย Canvas API
- การจัดการ event และ DOM ด้วย JavaScript
- การใช้ textarea เพื่อรองรับข้อมูลหลายบรรทัด และแสดงผลด้วย `white-space: pre-line`
- การเรียก API ด้วย Fetch API
- การบันทึกข้อมูลผู้ใช้ด้วย localStorage
- การออกแบบ UI ให้มี interaction แต่ยังอ่านง่ายและ clean

## Current Status

โปรเจกต์อยู่ในสถานะ frontend prototype ที่พร้อมสำหรับการตรวจ UI/UX และเตรียม deploy ต่อ สามารถนำไปต่อยอดเป็นเวอร์ชัน deploy บน GitHub Pages, Netlify หรือ Vercel ได้

## Interview Preparation

อ่านไฟล์ `CODE_EXPLAIN.md` เพื่อเตรียมอธิบายโค้ดตอนสัมภาษณ์ โดยมีสรุปหน้าที่ของแต่ละไฟล์, ฟังก์ชันสำคัญใน JavaScript, interaction ที่อยู่ในโปรเจกต์ และตัวอย่างคำถามที่อาจเจอ

## Submission

อ่านไฟล์ `SUBMISSION_GUIDE.md` สำหรับขั้นตอนสร้าง GitHub public repository, push โค้ด และเปิด GitHub Pages

## Suggested Next Steps

1. ตรวจ UI จริงบน browser ทั้ง desktop และ mobile
2. ปรับข้อมูล profile ให้เป็นข้อมูลจริงของผู้สมัคร
3. สร้าง GitHub public repository แล้ว push โค้ด
4. Deploy เป็น public URL สำหรับส่งงาน
5. เตรียมคำอธิบายสั้น ๆ สำหรับนำเสนอ concept และ interaction

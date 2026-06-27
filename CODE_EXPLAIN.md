# Code Explanation for Interview

ไฟล์นี้ใช้เตรียมตัวอธิบายโค้ดตอนสัมภาษณ์ DevPool 2569 โดยสรุปว่าแต่ละไฟล์ทำหน้าที่อะไร และส่วน JavaScript สำคัญทำงานอย่างไร

## Project Overview

โปรเจกต์นี้เป็นเว็บ frontend หน้าเดียว มี 5 ไฟล์หลัก:

```text
index.html        โครงสร้างหน้าเว็บและ element ที่ผู้ใช้เห็น
style.css         หน้าตา layout, สี, responsive, pixel style
script.js         interaction, form update, radar chart, API, localStorage
README.md         คำอธิบายโปรเจกต์สำหรับคนอ่าน repo
CODE_EXPLAIN.md   คำอธิบายโค้ดสำหรับเตรียมสัมภาษณ์
```

## index.html

`index.html` คือโครงสร้างหลักของหน้าเว็บ

ส่วนสำคัญ:

- `<header class="topbar">` แสดงชื่อภารกิจและปุ่มเปลี่ยน theme
- `<section class="panel character-card">` คือการ์ดหลักของหน้า
- `.avatar-stage` คือพื้นที่แสดง avatar และกล่องข้อมูลอากาศ
- `<svg class="pixel-portrait">` คือ avatar แบบ pixel ที่วาดด้วย SVG
- `<canvas id="skillChart">` คือพื้นที่วาด radar chart
- `.profile-strip` คือข้อมูลแนะนำตัว
- `#controlDrawer` คือ drawer สำหรับเปิด/ซ่อน Control Deck
- `#profileForm` คือ form สำหรับแก้ข้อมูล profile และ avatar
- `#nameInput`, `#departmentInput`, `#reasonInput` เป็น textarea ที่รองรับการกด Enter เพื่อขึ้นบรรทัดใหม่
- `#skillControls` คือพื้นที่ที่ JavaScript สร้าง slider skill ขึ้นมาเอง

## style.css

`style.css` ใช้ควบคุมหน้าตาและ layout ของเว็บ

ส่วนสำคัญ:

- `:root` เก็บ CSS variables เช่น สีหลัก, สี avatar, radius, spacing
- `body:not(.dark)` กำหนดค่าสีของ light mode
- `.character-card` จัด layout หลักเป็น avatar ฝั่งซ้ายและ radar chart ฝั่งขวา
- `.avatar-stage` สร้างกรอบ avatar พร้อมพื้นหลัง neon/pixel
- `.pixel-portrait` และ class ที่ขึ้นต้นด้วย `.px-` ใช้ตกแต่ง SVG avatar
- `.profile-strip` จัดข้อมูลแนะนำตัวให้เป็น grid
- `#displayName`, `#displayDepartment`, `#displayReason` ใช้ `white-space: pre-line` เพื่อแสดงบรรทัดใหม่จาก textarea
- `.drawer`, `.drawer.is-open` ทำ animation เปิด/ซ่อน Customize Deck
- spacing, avatar และ chart ถูกย่อให้หน้า desktop พอดีกับความสูงจอมากที่สุด โดยไม่ล็อก scroll ของหน้า
- `overflow: hidden` ที่ยังมีใน CSS ใช้เฉพาะกับ drawer, panel และกรอบ avatar เพื่อซ่อนขอบด้านใน
- `form`, `.color-grid`, `.toggle-grid`, `.skill-controls` จัด layout ของ control
- `@media` ใช้ปรับ layout ให้เหมาะกับจอเล็ก

## script.js

`script.js` เป็นไฟล์ที่ทำให้หน้าเว็บโต้ตอบได้

### 1. defaultProfile

```js
const defaultProfile = { ... };
```

เก็บค่าเริ่มต้นของเว็บ เช่น:

- ชื่อ
- บทบาท
- เหตุผลที่อยากเข้า DevPool
- สีผม สีเสื้อ สี neon สี headset
- เปิด/ปิด glasses และ headset
- dark mode
- ค่า skill สำหรับ radar chart

ถ้ากด Reset ระบบจะกลับมาใช้ข้อมูลชุดนี้

### 2. elements

```js
const elements = {
  displayName: document.querySelector("#displayName"),
  ...
};
```

ส่วนนี้ใช้ `document.querySelector()` เพื่อเก็บ element สำคัญจาก HTML ไว้ใน object เดียว ทำให้เรียกใช้งานในฟังก์ชันต่าง ๆ ได้ง่าย เช่น:

- `elements.displayName` คือจุดที่แสดงชื่อบน profile
- `elements.nameInput` คือ textarea สำหรับกรอกชื่อ รองรับหลายบรรทัด เช่น ชื่อไทยและชื่ออังกฤษ
- `elements.departmentInput` คือ textarea สำหรับกรอกตำแหน่งหรือสังกัด รองรับหลายบรรทัด
- `elements.reasonInput` คือ textarea สำหรับกรอกเหตุผลที่อยากเข้า DevPool
- `elements.canvas` คือ canvas สำหรับ radar chart
- `elements.controlToggle` คือปุ่มเปิด/ซ่อน drawer

### 3. loadProfile()

```js
function loadProfile() { ... }
```

ทำหน้าที่โหลดข้อมูลจาก `localStorage`

ถ้ามีข้อมูลเก่าที่เคยบันทึกไว้ จะนำกลับมาใช้เมื่อเปิดหน้าใหม่ ถ้าไม่มีข้อมูล หรือข้อมูลเสีย จะใช้ `defaultProfile`

### 4. saveProfile()

```js
function saveProfile() {
  localStorage.setItem(storageKey, JSON.stringify(profile));
}
```

บันทึกค่า profile ปัจจุบันลง browser ด้วย `localStorage`

เหตุผลที่ต้องใช้ `JSON.stringify()` เพราะ `localStorage` เก็บข้อมูลเป็น string เท่านั้น จึงต้องแปลง object เป็นข้อความก่อน

### 5. updateProfileView()

```js
function updateProfileView() { ... }
```

ทำหน้าที่นำข้อมูลจากตัวแปร `profile` ไปแสดงบนหน้าเว็บ เช่น:

- แสดงชื่อ
- แสดงบทบาท
- แสดงเหตุผลที่อยากเข้า DevPool
- คำนวณค่าเฉลี่ย skill
- เปลี่ยนสี avatar ผ่าน CSS variables
- แสดง/ซ่อน glasses และ headset
- เปลี่ยนข้อความปุ่ม Light/Dark mode

### 6. createSkillControls()

```js
function createSkillControls() { ... }
```

สร้าง slider ของ skill ด้วย JavaScript โดยอ่านข้อมูลจาก `profile.skills`

ในแต่ละ skill จะสร้าง:

- label ชื่อ skill
- input type range
- ตัวเลขคะแนน

เมื่อเลื่อน slider จะเกิด event `input` แล้ว:

1. อัปเดตค่า skill ใน `profile`
2. เปลี่ยนตัวเลขคะแนนบนหน้า
3. เรียก `updateProfileView()`
4. เรียก `drawRadarChart()`
5. บันทึกลง `localStorage`

### 7. drawRadarChart()

```js
function drawRadarChart() { ... }
```

ใช้ Canvas API วาด radar chart

หลักการทำงาน:

1. ดึง context ด้วย `getContext("2d")`
2. ล้าง canvas เดิมด้วย `clearRect()`
3. วาดเส้น grid หลายระดับด้วย `drawPolygon()`
4. วาดเส้นแกนของแต่ละ skill
5. วางชื่อ skill และคะแนนรอบ chart
6. วาดพื้นที่ radar ตามค่าคะแนนจริง
7. วาดจุดสีชมพูตามตำแหน่งคะแนนแต่ละ skill

### 8. bindFormEvents()

```js
function bindFormEvents() { ... }
```

ใช้ `addEventListener()` เพื่อผูก interaction ทั้งหมดกับหน้าเว็บ

ตัวอย่าง:

- พิมพ์ในช่องชื่อ แล้ว profile เปลี่ยนทันที
- กด Enter ในช่อง Name, Department / Role หรือ Why DevPool แล้วข้อความที่แสดงบน profile จะขึ้นบรรทัดใหม่ตามที่พิมพ์
- เลือกสีผม แล้ว avatar เปลี่ยนสีทันที
- กด checkbox เพื่อเปิด/ปิด glasses หรือ headset
- กดปุ่ม theme เพื่อสลับ Light/Dark mode
- กด Random Build เพื่อสุ่ม profile
- กด Reset เพื่อกลับค่าเริ่มต้น
- กด Open Customize Deck เพื่อเปิด drawer

### 9. toggleControlDrawer()

```js
function toggleControlDrawer() { ... }
```

เปิดหรือซ่อน Customize Deck

ฟังก์ชันนี้เปลี่ยน:

- `hidden`
- class `is-open`
- `aria-expanded`
- ข้อความปุ่มจาก `Open Customize Deck` เป็น `Hide Customize Deck`
- สัญลักษณ์จาก `+` เป็น `-`

### 10. randomizeBuild()

```js
function randomizeBuild() { ... }
```

สุ่ม class, สีผม, สีเสื้อ, สี neon, สี headset, accessory และ skill

หลังสุ่มจะเรียก:

- `saveProfile()`
- `updateEverything()`

เพื่อให้ข้อมูลใหม่แสดงบนหน้าและถูกบันทึก

### 11. loadAirQuality()

```js
async function loadAirQuality() { ... }
```

ใช้ `fetch()` ดึงข้อมูลคุณภาพอากาศจาก Open-Meteo Air Quality API

ข้อมูลที่ใช้:

- `pm2_5`
- `us_aqi`

ถ้า API ดึงได้สำเร็จ จะแสดงข้อความเหนือ avatar เช่น:

```text
PM2.5 11 | AQI 32 Good
```

ถ้าดึงไม่ได้ จะแสดง:

```text
Air data unavailable
```

### 12. updateEverything()

```js
function updateEverything() {
  updateFormValues();
  updateProfileView();
  createSkillControls();
  drawRadarChart();
}
```

เป็นฟังก์ชันรวมสำหรับ refresh ทุกส่วนของหน้าเว็บ

ใช้ตอน:

- เปิดหน้าเว็บครั้งแรก
- กด Reset
- กด Random Build

## Main Interactions and Where They Are

| Interaction | HTML | JavaScript |
| --- | --- | --- |
| Light/Dark mode | `#themeButton` | `bindFormEvents()` |
| Open/Hide drawer | `#controlToggle`, `#controlDrawer` | `toggleControlDrawer()` |
| Edit profile live and multiline text | `#nameInput`, `#departmentInput`, `#reasonInput` | `updateText()` |
| Change avatar colors | color inputs | `updateColor()` |
| Toggle glasses/headset | checkboxes | `updateAccessory()` |
| Skill sliders | `#skillControls` | `createSkillControls()` |
| Radar chart | `#skillChart` | `drawRadarChart()` |
| Random Build | `#randomButton` | `randomizeBuild()` |
| Reset | `#resetButton` | `cloneDefaultProfile()`, `updateEverything()` |
| Air quality API | `#airBubble` | `loadAirQuality()` |

## If I Want to Add One More Feature

ตัวอย่าง: เพิ่มปุ่ม Save Message

ต้องแก้โดยประมาณ:

1. เพิ่มปุ่มใน `index.html`
2. เพิ่ม style ของปุ่มใน `style.css` ถ้าต้องการ
3. เพิ่ม `document.querySelector()` ใน `elements`
4. เพิ่ม `addEventListener()` ใน `bindFormEvents()`
5. เขียน function ใหม่ใน `script.js`

## AI Usage Note

โปรเจกต์นี้ใช้ AI ช่วยวางโครง สร้าง UI และปรับโค้ดหลายส่วน แต่เจ้าของงานควรอ่านและเข้าใจส่วนสำคัญเหล่านี้ก่อนสัมภาษณ์:

- DOM และ `querySelector`
- Event และ `addEventListener`
- การอัปเดตข้อมูลจาก form ไปยังหน้า profile
- การใช้ textarea ร่วมกับ `white-space: pre-line` เพื่อรองรับข้อความหลายบรรทัด
- Canvas radar chart
- Fetch API
- localStorage
- CSS variables ที่ใช้เปลี่ยนสี avatar และ theme

## Interview Practice Questions

1. `document.querySelector()` ใช้ทำอะไร
2. `addEventListener("input", ...)` ต่างจาก `click` อย่างไร
3. ทำไมต้องใช้ `localStorage`
4. `drawRadarChart()` วาดกราฟจากข้อมูลอะไร
5. `fetch()` ดึงข้อมูลจากที่ไหน
6. ถ้าจะเพิ่ม skill ใหม่ ต้องแก้ตรงไหน
7. ถ้าจะเปลี่ยน default profile ต้องแก้ตรงไหน
8. ถ้า API ใช้งานไม่ได้ หน้าเว็บแสดงอะไร
9. ทำไม Name และ Department / Role ถึงใช้ `textarea` แทน `input`
10. `white-space: pre-line` ช่วยเรื่องการแสดงผลอย่างไร

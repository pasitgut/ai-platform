# Lesson 01: Context Engineering

## เนื้อหา (Content)
* **Context engineering** = วิศวกรรมของการออกแบบ "สิ่งที่ AI รู้" เพื่อให้ตอบได้ดีที่สุด — สำคัญกว่า prompt engineering
* **Chunking strategy:** แบ่งเอกสารใหญ่เป็นส่วนย่อยที่มีความหมายในตัวเอง → ให้ AI ทีละส่วนพร้อม overlap เล็กน้อย
* **Memory systems:** สรุปบทสนทนาก่อนหน้า → ใส่ไว้ต้น session ใหม่ → AI จำ context ข้ามสนทนาได้
* **Long-context optimization:** ใส่ข้อมูลสำคัญที่สุดต้นและท้าย prompt — AI จำได้ดีกว่าส่วนกลาง (proven ใน research)
* **Prompt orchestration:** ออกแบบว่า context ชิ้นไหนให้ตอนไหน — ไม่ dump ทุกอย่างทีเดียว แต่ให้ตาม flow ของงาน

## ✦ ลองทำได้เลย (Takeaway)
ทดลอง: session หนึ่งใส่ background ของตัวเองและงานไว้ต้น conversation เทียบกับ session ที่ไม่ใส่ — เห็นความต่างชัดเจนมาก

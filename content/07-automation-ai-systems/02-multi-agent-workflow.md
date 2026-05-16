# Lesson 02: Multi-Agent Workflow

## เนื้อหา (Content)
* **Multi-agent:** หลาย AI instances ทำงานร่วมกัน แต่ละตัวมี role ชัดเจน — ดีกว่า 1 AI ทำทุกอย่างเอง
* **Planner/Executor/Reviewer pattern:** Planner วางแผน → Executor ลงมือทำ → Reviewer ตรวจคุณภาพ → ปรับถ้าไม่ผ่าน
* **Review loop:** AI สร้าง output → AI อีกตัว critique → AI แรก ปรับตาม feedback → iterate จนผ่าน threshold
* **Task delegation:** ถ้างาน parallel ได้ → assign ให้หลาย agent ทำพร้อมกัน แล้ว merge results
* **เริ่มง่ายๆ:** ใน 1 conversation ใช้ prompt เปลี่ยน role — "ตอนนี้คุณคือ critic ตรวจงานนี้อย่างเข้มงวด"

## เครื่องมือที่ใช้ (Tools)
* Claude
* OpenAI Assistants
* LangGraph

## ✦ ลองทำได้เลย (Takeaway)
ลอง 3-prompt workflow: (1) "วางแผน outline ที่ดีที่สุด" → (2) "เขียนตาม outline" → (3) "ตรวจและให้ feedback ว่าควรปรับอะไร" เปรียบกับทำแบบเดียว

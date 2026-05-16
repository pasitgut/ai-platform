# Lesson 01: Token, Cost & Workflow Optimization

## เนื้อหา (Content)
* **Token optimization:** prompt กระชับ ให้ context เฉพาะที่จำเป็น อย่า dump ทุกอย่าง — ยิ่ง precise ยิ่งประหยัดและตอบดีกว่า
* **Model selection:** งานง่าย (summary, rewrite) → ใช้ model เล็ก (ถูกกว่า 10×) | งานซับซ้อน (analysis, reasoning) → model ใหญ่
* **Batching:** งาน repetitive → รวม batch ส่งทีเดียว แทนที่จะส่งทีละชิ้น ลด overhead ได้มาก
* **Caching:** system prompt ที่เหมือนกันในหลาย request → ใช้ prompt caching ลด cost ได้ 80–90%
* **Prompt templates:** ทำ template สำหรับงานที่ทำบ่อย → ไม่ต้องเขียน prompt ใหม่ทุกครั้ง ประหยัดเวลาและ token
* **Cost-aware design:** อย่าให้ AI ทำงานที่ไม่จำเป็น — filter ก่อนส่ง AI, ใช้ rule-based logic สำหรับ simple cases

## ✦ ลองทำได้เลย (Takeaway)
สร้าง prompt library: เก็บ prompt ที่ใช้ได้ดีไว้ใน Notion หรือ Notes — ทุกครั้งที่ AI ตอบดีมาก save prompt นั้น

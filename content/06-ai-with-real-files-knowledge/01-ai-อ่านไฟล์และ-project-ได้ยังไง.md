# Lesson 01: AI อ่านไฟล์และ Project ได้ยังไง

## เนื้อหา (Content)
* **Context management:** อัพโหลด files ใน Claude → AI อ่านและเชื่อมโยงข้อมูลข้ามไฟล์ได้ในครั้งเดียว
* **Embeddings ง่ายๆ:** ใส่ข้อความใน context โดยตรง ไม่ต้องตั้งค่าพิเศษ — เหมาะกับ documents ขนาดไม่ใหญ่มาก
* **Long-context workflow:** ให้ context ทั้งหมดตั้งแต่ต้น session — AI จะ consistent ตลอดมากกว่าการแบ่งหลาย session
* **Project onboarding:** dump README + docs + structure → "อธิบาย project นี้ให้ฉันเข้าใจใน 5 นาที รวมถึง tech stack, architecture, dependency"
* **Document Q&A:** อัพโหลด SOP, policy, research paper → ถามคำถาม specific แทนที่จะอ่านทั้งหมด

## Demo ในบทเรียน
* อ่านทั้ง project, วิเคราะห์ architecture
* หา dependency

## เครื่องมือที่ใช้ (Tools)
* Claude
* NotebookLM

## ✦ ลองทำได้เลย (Takeaway)
ลองเอา README หรือ docs ของ project ที่ทำอยู่ upload แล้วถาม "สรุป architecture และบอกว่าถ้าอยากแก้ feature X ต้องแก้ file อะไรบ้าง"

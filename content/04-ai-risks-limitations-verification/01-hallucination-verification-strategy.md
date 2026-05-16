# Lesson 01: Hallucination & Verification Strategy

## เนื้อหา (Content)
* **Hallucination** คือการที่ AI "แต่งข้อมูล" ขึ้นมาโดยฟังดูมั่นใจ — เกิดจาก pattern matching ไม่ใช่ "รู้จริง"
* **Confidence trap:** น้ำเสียง AI ฟังดู confident ไม่ได้แปลว่าถูก — ยิ่ง technical หรือ specific ยิ่งต้อง verify
* **Fact-check workflow:** ถาม AI → ถาม "มั่นใจแค่ไหน? อ้างอิงจากอะไร?" → cross-check กับแหล่งอื่น → ยืนยัน
* สิ่งที่ต้อง verify เสมอ: ตัวเลขสถิติ, ชื่อคน/องค์กร, วันที่, citation, กฎหมาย/นโยบาย, ราคา
* ลด hallucination: ให้ข้อมูล reference ใน prompt เลย ("จากเอกสารนี้..."), ให้ AI บอก source, ใช้ reflection prompt

## ✦ ลองทำได้เลย (Takeaway)
Rule of thumb: ข้อมูลที่จะใช้ตัดสินใจสำคัญ หรือ share ต่อสาธารณะ → ต้อง verify นอก AI เสมอ อย่าเชื่อ AI 100%

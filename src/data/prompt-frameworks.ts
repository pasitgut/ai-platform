export interface PromptInput {
  id: string;
  label: string;
  placeholder: string;
  description: string;
}

export interface PromptFramework {
  id: string;
  name: string;
  description: string;
  goodFor: string[];
  badFor: string[];
  example: string;
  inputs: PromptInput[];
  template: (values: Record<string, string>) => string;
}

export const promptFrameworks: PromptFramework[] = [
  {
    id: "rtf",
    name: "RTF (Role, Task, Format)",
    description: "Framework พื้นฐานที่ใช้ง่ายและรวดเร็วที่สุด เหมาะสำหรับงานสั่งการทั่วไป",
    goodFor: ["งานสั่งการรวดเร็ว", "งานที่ไม่ซับซ้อน", "เมื่อมีเวลาจำกัด"],
    badFor: ["งานที่ต้องการบริบทสูง", "งานวิจัยเชิงลึก", "งานสร้างสรรค์ที่ซับซ้อน"],
    example: "ในฐานะ [Role: Content Creator] ช่วยสรุป [Task: บทความเรื่อง AI] ให้ออกมาเป็น [Format: Bullet points 5 ข้อ]",
    inputs: [
      { id: "role", label: "Role (บทบาท)", placeholder: "เช่น Content Creator, Senior Developer, ผู้เชี่ยวชาญด้านการตลาด", description: "กำหนดว่าให้ AI สวมบทบาทเป็นใคร" },
      { id: "task", label: "Task (งานที่ให้ทำ)", placeholder: "เช่น เขียนบทความ, ตรวจแก้โค้ด, สรุปรายงาน", description: "ระบุงานที่คุณต้องการให้ AI จัดการ" },
      { id: "format", label: "Format (รูปแบบผลลัพธ์)", placeholder: "เช่น Bullet points, ตาราง, ภาษาทางการ, JSON", description: "กำหนดรูปแบบหน้าตาของผลลัพธ์ที่ต้องการ" },
    ],
    template: (v) => `Role: ${v.role || "[บทบาท]"}\nTask: ${v.task || "[งานที่ให้ทำ]"}\nFormat: ${v.format || "[รูปแบบผลลัพธ์]"}`,
  },
  {
    id: "create",
    name: "CREATE (Context, Request, Explanation, Action, Tone, Extra)",
    description: "Framework ระดับสูงที่ช่วยให้ AI เข้าใจบริบทและข้อจำกัดอย่างครบถ้วน",
    goodFor: ["งานสำคัญที่ต้องการความแม่นยำสูง", "งานเขียนเชิงลึก", "การแก้ปัญหาที่ซับซ้อน"],
    badFor: ["งานจิปาถะทั่วไป", "เมื่อต้องการผลลัพธ์เพียงบรรทัดเดียว"],
    example: "ให้ข้อมูลว่าบริษัทเราทำอะไร (Context) สั่งให้เขียนแผนการตลาด (Request) อธิบายเป้าหมาย (Explanation)...",
    inputs: [
      { id: "context", label: "Context (บริบท)", placeholder: "เช่น ฉันกำลังทำธุรกิจร้านกาแฟในย่านสยามสแควร์...", description: "ปูพื้นหลังเพื่อให้ AI เข้าใจสถานการณ์" },
      { id: "request", label: "Request (สิ่งที่ต้องการ)", placeholder: "ช่วยเขียนแผนโปรโมชั่นเปิดร้านใหม่...", description: "ระบุสิ่งที่คุณต้องการอย่างชัดเจน" },
      { id: "explanation", label: "Explanation (คำอธิบายเพิ่มเติม)", placeholder: "เป้าหมายคือต้องการคนเข้าร้านเพิ่ม 20% ในเดือนแรก...", description: "ระบุเหตุผลหรือเป้าหมายเบื้องหลัง" },
      { id: "action", label: "Action (ขั้นตอนการลงมือ)", placeholder: "นำเสนอเป็นไอเดีย 5 ข้อ พร้อมงบประมาณคร่าวๆ...", description: "สั่งการว่าจะให้ AI เริ่มต้นทำอย่างไร" },
      { id: "tone", label: "Tone (อารมณ์/โทนเสียง)", placeholder: "เป็นกันเอง, ดูทันสมัย, น่าตื่นเต้น...", description: "กำหนดบุคลิกในการสื่อสาร" },
      { id: "extra", label: "Extra (ข้อกำหนดพิเศษ)", placeholder: "ไม่ใช้คำศัพท์เทคนิคเกินไป, ความยาวไม่เกิน 500 คำ...", description: "ข้อจำกัดหรือสิ่งที่ต้องระวังเป็นพิเศษ" },
    ],
    template: (v) => `[Context]: ${v.context || "-"}\n[Request]: ${v.request || "-"}\n[Explanation]: ${v.explanation || "-"}\n[Action]: ${v.action || "-"}\n[Tone]: ${v.tone || "-"}\n[Extra]: ${v.extra || "-"}`,
  },
  {
    id: "pas",
    name: "PAS (Problem, Agitate, Solution)",
    description: "Framework ระดับตำนานสำหรับนักการตลาดและ Copywriter เพื่อกระตุ้นให้เกิดการตัดสินใจ",
    goodFor: ["การเขียน Caption ขายของ", "ทำ Landing Page", "โฆษณา Facebook/Google"],
    badFor: ["งานวิชาการ", "งานที่เป็นข้อมูลข้อเท็จจริงล้วนๆ", "การสั่งงานภายในองค์กร"],
    example: "เริ่มด้วยปัญหาที่ลูกค้าเจอ (Problem) ย้ำเตือนถึงความเจ็บปวด (Agitate) และเสนอทางแก้ (Solution)",
    inputs: [
      { id: "problem", label: "Problem (ปัญหาที่เจอ)", placeholder: "เช่น นอนไม่ค่อยหลับเพราะเครียดเรื่องงาน...", description: "ระบุปัญหาที่กลุ่มเป้าหมายกำลังเผชิญ" },
      { id: "agitate", label: "Agitate (ขยี้ปัญหา)", placeholder: "หากปล่อยไว้สุขภาพจะแย่ ผิวพรรณจะโทรมลงเรื่อยๆ...", description: "ขยี้ความเจ็บปวดให้เห็นภาพชัดเจนขึ้น" },
      { id: "solution", label: "Solution (ทางออก/สินค้าของคุณ)", placeholder: "น้ำมันหอมระเหยสูตรพิเศษ ช่วยให้ผ่อนคลาย...", description: "นำเสนอทางแก้ปัญหาหรือสินค้าของคุณ" },
    ],
    template: (v) => `[Problem]: ${v.problem || "-"}\n[Agitate]: ${v.agitate || "-"}\n[Solution]: ${v.solution || "-"}`,
  },
];

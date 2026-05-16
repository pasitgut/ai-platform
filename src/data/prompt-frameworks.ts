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
  {
    id: "race",
    name: "RACE (Role, Action, Context, Expectation)",
    description: "Framework ที่เน้นผลลัพธ์และความคาดหวังที่ชัดเจน เหมาะสำหรับงานเขียนและงานวิเคราะห์",
    goodFor: ["งานเขียนคอนเทนต์", "งานวิเคราะห์ข้อมูล", "งานที่เน้นผลลัพธ์ชัดเจน"],
    badFor: ["งานที่ไม่มีเป้าหมายชัดเจน", "งานที่ต้องการความคิดสร้างสรรค์แบบปลายเปิด"],
    example: "ในฐานะนักการตลาด (Role) ช่วยเขียนอีเมลขายของ (Action) สำหรับลูกค้ากลุ่ม SME (Context) โดยต้องการอัตราการคลิก 5% (Expectation)",
    inputs: [
      { id: "role", label: "Role (บทบาท)", placeholder: "เช่น นักการตลาด, นักวิเคราะห์ข้อมูล, ผู้เชี่ยวชาญด้าน SEO", description: "กำหนดบทบาทของ AI" },
      { id: "action", label: "Action (การกระทำ)", placeholder: "เช่น เขียนอีเมล, วิเคราะห์ยอดขาย, ปรับแต่งเนื้อหา", description: "ระบุสิ่งที่ต้องการให้ AI ทำ" },
      { id: "context", label: "Context (บริบท)", placeholder: "เช่น สำหรับกลุ่มลูกค้า SME ที่สนใจเทคโนโลยี...", description: "รายละเอียดแวดล้อมที่สำคัญ" },
      { id: "expectation", label: "Expectation (ความคาดหวัง)", placeholder: "เช่น ต้องการเนื้อหาที่อ่านง่ายและกระตุ้นการตัดสินใจ...", description: "ผลลัพธ์สุดท้ายที่ต้องการเห็น" },
    ],
    template: (v) => `[Role]: ${v.role || "-"}\n[Action]: ${v.action || "-"}\n[Context]: ${v.context || "-"}\n[Expectation]: ${v.expectation || "-"}`,
  },
  {
    id: "costar",
    name: "CO-STAR (Context, Objective, Style, Tone, Audience, Response)",
    description: "Framework ระดับมืออาชีพสำหรับการวางแผนกลยุทธ์และการสื่อสารที่ต้องการความแม่นยำสูงสุด",
    goodFor: ["งานวางแผนกลยุทธ์", "การสื่อสารในองค์กร", "งานที่ต้องการความซับซ้อนสูง"],
    badFor: ["งานทั่วไปที่เน้นความเร็ว", "คำถามสั้นๆ"],
    example: "ให้ข้อมูลตลาด (Context) ระบุเป้าหมาย (Objective) กำหนดสไตล์การเขียน (Style)...",
    inputs: [
      { id: "context", label: "Context (บริบท)", placeholder: "เช่น สถานการณ์ตลาดในปัจจุบันมีการแข่งขันสูง...", description: "ข้อมูลพื้นหลังและสถานการณ์" },
      { id: "objective", label: "Objective (เป้าหมาย)", placeholder: "เช่น เพิ่มยอดขาย 10% ภายในไตรมาสแรก...", description: "สิ่งที่คุณต้องการบรรลุ" },
      { id: "style", label: "Style (สไตล์การเขียน)", placeholder: "เช่น เขียนแบบเล่าเรื่อง, เขียนแบบวิชาการ...", description: "รูปแบบการนำเสนอเนื้อหา" },
      { id: "tone", label: "Tone (โทนเสียง)", placeholder: "เช่น มืออาชีพ, จริงจัง, น่าเชื่อถือ...", description: "อารมณ์ของการสื่อสาร" },
      { id: "audience", label: "Audience (กลุ่มเป้าหมาย)", placeholder: "เช่น ผู้บริหารระดับสูง, นักลงทุน, ลูกค้าทั่วไป...", description: "ระบุว่าใครจะเป็นคนรับสารนี้" },
      { id: "response", label: "Response (รูปแบบการตอบกลับ)", placeholder: "เช่น รายงานสรุปความยาว 2 หน้า, สไลด์นำเสนอ...", description: "ลักษณะของผลลัพธ์ที่ต้องการ" },
    ],
    template: (v) => `[Context]: ${v.context || "-"}\n[Objective]: ${v.objective || "-"}\n[Style]: ${v.style || "-"}\n[Tone]: ${v.tone || "-"}\n[Audience]: ${v.audience || "-"}\n[Response]: ${v.response || "-"}`,
  },
  {
    id: "care",
    name: "CARE (Context, Action, Result, Example)",
    description: "Framework ที่ช่วยให้ AI เข้าใจตัวอย่างและผลลัพธ์ที่ต้องการอย่างเป็นรูปธรรม",
    goodFor: ["งานที่ต้องการรูปแบบเฉพาะ", "งานที่ต้องการตัวอย่างประกอบ", "งานสอนหรืออธิบาย"],
    badFor: ["งานที่ไม่มีตัวอย่างชัดเจน", "งานแนวคิดเชิงทฤษฎีจ๋า"],
    example: "อธิบายที่มา (Context) สั่งงาน (Action) ระบุผลลัพธ์ที่อยากเห็น (Result) พร้อมให้ตัวอย่าง (Example)",
    inputs: [
      { id: "context", label: "Context (บริบท)", placeholder: "เช่น เรากำลังจัดเวิร์กชอปเรื่อง AI สำหรับพนักงาน...", description: "ปูพื้นหลังของงาน" },
      { id: "action", label: "Action (การกระทำ)", placeholder: "ช่วยร่างกำหนดการ 1 วัน...", description: "งานที่ต้องการให้ AI ทำ" },
      { id: "result", label: "Result (ผลลัพธ์)", placeholder: "ต้องการตารางเวลาที่แบ่งช่วงเช้าและบ่ายชัดเจน...", description: "เป้าหมายของงานนี้" },
      { id: "example", label: "Example (ตัวอย่าง)", placeholder: "เช่น 09.00 - 10.00: แนะนำพื้นฐาน AI...", description: "ตัวอย่างรูปแบบที่ต้องการ" },
    ],
    template: (v) => `[Context]: ${v.context || "-"}\n[Action]: ${v.action || "-"}\n[Result]: ${v.result || "-"}\n[Example]: ${v.example || "-"}`,
  },
  {
    id: "era",
    name: "ERA (Expectation, Role, Action)",
    description: "Framework ฉบับย่อที่เน้นความเร็วแต่ยังคงความชัดเจนในบทบาทและผลลัพธ์",
    goodFor: ["งานที่ต้องการความรวดเร็ว", "งานคำสั่งสั้นๆ ที่มีเป้าหมายชัดเจน"],
    badFor: ["งานที่ซับซ้อนและมีรายละเอียดเยอะ", "งานที่ต้องการบริบทสูง"],
    example: "ต้องการสรุปเนื้อหา (Expectation) ในฐานะเลขานุการ (Role) ช่วยจดประเด็นสำคัญ (Action)",
    inputs: [
      { id: "expectation", label: "Expectation (ความคาดหวัง)", placeholder: "เช่น สรุปใจความสำคัญใน 3 บรรทัด...", description: "ผลลัพธ์ที่คุณต้องการเห็น" },
      { id: "role", label: "Role (บทบาท)", placeholder: "เช่น ผู้สรุปข้อมูล, เลขานุการ, นักวิจัย...", description: "สวมบทบาทให้ AI" },
      { id: "action", label: "Action (การกระทำ)", placeholder: "ช่วยอ่านและสรุปไฟล์บทความนี้...", description: "งานที่ต้องทำ" },
    ],
    template: (v) => `[Expectation]: ${v.expectation || "-"}\n[Role]: ${v.role || "-"}\n[Action]: ${v.action || "-"}`,
  },
];

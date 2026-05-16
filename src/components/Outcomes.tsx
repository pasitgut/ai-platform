const outcomes = [
  {
    icon: "✍️",
    title: "เขียนและสื่อสารได้เร็วขึ้น 5–10×",
    description: "ร่าง email, report, proposal, content ด้วย AI — แก้แค่ tone ไม่ต้องเขียนใหม่ตั้งแต่ต้น",
    bg: "#eef7f2"
  },
  {
    icon: "🔍",
    title: "Research ได้ลึกและเร็วกว่าเดิม",
    description: "ใช้ Perplexity + NotebookLM สร้าง knowledge base ส่วนตัว วิเคราะห์ตลาดและคู่แข่งได้ในชั่วโมงเดียว",
    bg: "#eef1fd"
  },
  {
    icon: "⚙️",
    title: "สร้าง AI Workflow ของตัวเอง",
    description: "ออกแบบ automation pipeline ที่ทำงานซ้ำๆ ให้ AI ดูแล ตั้งแต่ content pipeline ยัน customer support",
    bg: "#fff8ee"
  },
  {
    icon: "🧠",
    title: "Prompt ได้อย่างมืออาชีพ",
    description: "เข้าใจ anatomy ของ prompt ที่ดี ใช้ advanced techniques เช่น chain prompting, few-shot, reflection",
    bg: "#fef2f2"
  },
  {
    icon: "🤖",
    title: "สร้าง Custom AI สำหรับงานของคุณ",
    description: "สร้าง Claude Projects / Custom GPTs ที่มี persona, knowledge base, และ instruction ตรงกับ workflow จริง",
    bg: "#f5f0ff"
  },
  {
    icon: "🛡️",
    title: "ใช้ AI อย่างปลอดภัยและฉลาด",
    description: "รู้จัก hallucination, fact-check workflow, และ skill ที่ต้องพัฒนาให้ AI ทดแทนไม่ได้",
    bg: "#eef7f2"
  }
];

export default function Outcomes() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-18" id="outcomes">
      <div className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--text-tertiary)] mb-3">ผลลัพธ์ที่ได้</div>
      <h2 className="font-display text-[28px] md:text-[38px] leading-[1.2] text-[var(--text-primary)] mb-4">เรียนจบแล้วทำอะไรได้บ้าง</h2>
      <p className="text-[16px] text-[var(--text-secondary)] max-w-[560px] leading-[1.7] font-light mb-12">ทุก lesson ออกแบบให้นำไปใช้งานได้ทันที ไม่ใช่แค่รู้ทฤษฎี</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {outcomes.map((item, idx) => (
          <div key={idx} className="bg-white border border-[var(--border)] rounded-[var(--radius-lg)] p-6 transition-all hover:shadow-[var(--shadow-md)] hover:-translate-y-[2px]">
            <div className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center text-[20px] mb-4" style={{ backgroundColor: item.bg }}>
              {item.icon}
            </div>
            <h3 className="text-[15px] font-medium text-[var(--text-primary)] mb-2">{item.title}</h3>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.6] font-light">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

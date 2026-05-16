const bonuses = [
  {
    emoji: "📚",
    title: "Prompt Library",
    description: "คลัง prompt สำเร็จรูป 50+ รายการ แยกตาม use case"
  },
  {
    emoji: "🗺️",
    title: "AI Workflow Templates",
    description: "template workflow สำหรับ content, research, sales, support"
  },
  {
    emoji: "🛠️",
    title: "Recommended AI Stack",
    description: "เครื่องมือ AI ที่ควรใช้แต่ละ use case พร้อม setup guide"
  },
  {
    emoji: "🎯",
    title: "Real-world Use Cases",
    description: "ตัวอย่าง AI workflow จากธุรกิจจริงหลากหลายประเภท"
  }
];

export default function Bonus() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-18" id="bonus">
      <div className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--text-tertiary)] mb-3">Bonus Resources</div>
      <h2 className="font-display text-[28px] md:text-[38px] leading-[1.2] text-[var(--text-primary)] mb-4">ทรัพยากรเพิ่มเติม</h2>
      <p className="text-[16px] text-[var(--text-secondary)] max-w-[560px] leading-[1.7] font-light mb-10">สิ่งที่ได้นอกเหนือจากเนื้อหาหลัก</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {bonuses.map((item, idx) => (
          <div key={idx} className="bg-white border border-[var(--border)] rounded-[var(--radius-lg)] p-5 text-center transition-all hover:shadow-[var(--shadow-md)] hover:-translate-y-[1px]">
            <span className="text-[28px] mb-3 block">{item.emoji}</span>
            <h3 className="text-[14px] font-medium text-[var(--text-primary)] mb-1.5">{item.title}</h3>
            <p className="text-[12px] text-[var(--text-secondary)] leading-[1.5] font-light">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const tips = [
  {
    icon: "🔁",
    title: "ทดลองทันที ไม่ใช่รอจบก่อน",
    description: "ทุก lesson มี \"ลองทำได้เลย\" — ทำก่อนไปต่อ ความเข้าใจจะลึกขึ้น 3 เท่าเมื่อเทียบกับดูผ่านๆ"
  },
  {
    icon: "📋",
    title: "ใช้ context จากงานจริงของคุณ",
    description: "อย่าใช้ตัวอย่างสมมติ — เอางานที่กำลังทำจริงมาทดลองกับ AI จะได้ผลและเรียนรู้ได้เร็วที่สุด"
  },
  {
    icon: "🗂️",
    title: "เก็บ prompt ที่ใช้ได้ดีไว้",
    description: "สร้าง prompt library ส่วนตัว — ทุกครั้งที่ AI ตอบดีมาก เก็บ prompt นั้นไว้ใช้ซ้ำ"
  },
  {
    icon: "🤝",
    title: "มอง AI เป็น thinking partner",
    description: "ไม่ใช่ Google, ไม่ใช่ magic — AI ดีที่สุดเมื่อคุณคุยกับมันแบบคิดร่วมกัน ให้ context, feedback, และ direction"
  }
];

export default function Tips() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-18" id="tips">
      <div className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--text-tertiary)] mb-3">เคล็ดลับ</div>
      <h2 className="font-display text-[28px] md:text-[38px] leading-[1.2] text-[var(--text-primary)] mb-4">วิธีเรียนให้ได้ผลสูงสุด</h2>
      <p className="text-[16px] text-[var(--text-secondary)] max-w-[560px] leading-[1.7] font-light mb-12">mindset และวิธีการที่ทำให้คอร์สนี้คุ้มค่ากว่าการเรียน AI ทั่วไป</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((item, idx) => (
          <div key={idx} className="bg-white border border-[var(--border)] rounded-[var(--radius-lg)] p-6">
            <h3 className="text-[15px] font-medium text-[var(--text-primary)] mb-2 flex items-center gap-2">
              <span>{item.icon}</span>
              {item.title}
            </h3>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.6] font-light">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

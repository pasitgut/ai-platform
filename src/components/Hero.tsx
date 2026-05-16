export default function Hero() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 pt-20 pb-18 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
      <div>
        <div className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] uppercase text-[var(--accent)] bg-[var(--accent-light)] px-3 py-1.5 rounded-[20px] mb-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <span>✦</span> หลักสูตร AI ภาคปฏิบัติ
        </div>
        <h1 className="font-display text-[36px] md:text-[54px] leading-[1.12] text-[var(--text-primary)] mb-5 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
          เรียน AI ให้ <em className="italic text-[var(--accent)] not-italic">ใช้งานได้จริง</em> วันนี้
        </h1>
        <p className="text-[17px] text-[var(--text-secondary)] leading-[1.7] mb-8 font-light animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
          หลักสูตรครบวงจรตั้งแต่พื้นฐาน AI ไปจนถึง automation จริง — เน้นทำได้ทันที ไม่ต้องรอจบคอร์ส
        </p>
        <div className="flex gap-3 flex-wrap animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          <a href="#modules" className="btn-primary">ดูหลักสูตร →</a>
          <a href="#outcomes" className="btn-secondary">ผลลัพธ์ที่ได้</a>
        </div>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-3 gap-[1px] bg-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden border border-[var(--border)] animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
        <div className="bg-white p-6 md:px-5 text-center">
          <span className="font-display text-[28px] text-[var(--text-primary)] block">10</span>
          <div className="text-[12px] text-[var(--text-tertiary)] mt-1">โมดูลหลัก</div>
        </div>
        <div className="bg-white p-6 md:px-5 text-center">
          <span className="font-display text-[28px] text-[var(--text-primary)] block">~11</span>
          <div className="text-[12px] text-[var(--text-tertiary)] mt-1">ชั่วโมงรวม</div>
        </div>
        <div className="bg-white p-6 md:px-5 text-center">
          <span className="font-display text-[28px] text-[var(--text-primary)] block">100%</span>
          <div className="text-[12px] text-[var(--text-tertiary)] mt-1">ใช้งานได้จริง</div>
        </div>
      </div>
    </section>
  );
}

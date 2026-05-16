import Navigation from "@/components/Navigation";
import PromptGenerator from "@/components/PromptGenerator";

export const metadata = {
  title: "Prompt Generator — สร้าง Prompt คุณภาพสูงด้วย Framework มาตรฐาน",
  description: "เครื่องมือช่วยสร้าง Prompt โดยใช้ Framework ต่างๆ เช่น RTF, CREATE, PAS, RACE, CO-STAR เพื่อให้ได้ผลลัพธ์จาก AI ที่แม่นยำที่สุด",
};

export default function PromptGeneratorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Header Section */}
      <section className="bg-[var(--surface)] border-b border-[var(--border)] pt-16 pb-12 px-6">
        <div className="max-w-[1100px] mx-auto text-center">
          <h1 className="font-display text-[32px] md:text-[48px] text-[var(--text-primary)] mb-4 leading-tight">
            Generated Powered Prompt
          </h1>
          <p className="text-[16px] md:text-[18px] text-[var(--text-secondary)] max-w-[640px] mx-auto font-light">
            หยุดเดาสุ่มวิธีคุยกับ AI เลือกใช้ Framework ที่ออกแบบมาเพื่อดึงศักยภาพสูงสุดของ Model ออกมาให้คุณ
          </p>
        </div>
      </section>

      <PromptGenerator />

      <footer className="bg-[var(--surface)] border-t border-[var(--border)] py-8 px-6 text-center">
        <p className="text-[13px] text-[var(--text-tertiary)]">
          AI Practical Course — เครื่องมือเสริมเพื่อการใช้งาน AI อย่างมืออาชีพ
        </p>
      </footer>
    </main>
  );
}

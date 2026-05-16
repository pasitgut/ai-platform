import { getWorkflowsData } from "@/lib/workflows";
import WorkflowCard from "@/components/WorkflowCard";
import PromptLibraryCard from "@/components/PromptLibraryCard";
import Navigation from "@/components/Navigation";
import Link from "next/link";

export const metadata = {
  title: "AI Workflows & Prompt Library | AI Course",
  description: "ตัวอย่างการใช้งาน AI จริงในสายอาชีพต่างๆ และคลัง Prompt สำเร็จรูป",
};

export default async function WorkflowsPage() {
  const { caseStudies, promptLibrary } = await getWorkflowsData();

  return (
    <main className="min-h-screen bg-[var(--off-white)]">
      <Navigation />
      
      <div className="max-w-[1100px] mx-auto px-6 py-12 md:py-20">
        <header className="mb-16">
          <div className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--text-tertiary)] mb-3">Workflows & Templates</div>
          <h1 className="font-display text-[32px] md:text-[48px] leading-[1.1] text-[var(--text-primary)] mb-6">
            เพิ่มประสิทธิภาพด้วย AI <br className="hidden md:block" />
            ผ่าน Use Cases จริง
          </h1>
          <p className="text-[17px] text-[var(--text-secondary)] max-w-[600px] leading-[1.7] font-light">
            รวบรวมตัวอย่างการเปลี่ยนวิธีทำงานแบบเดิมมาเป็น AI-First และคลังคำสั่งสำเร็จรูปที่คุณสามารถก๊อปปี้ไปใช้ได้ทันที
          </p>
        </header>

        {/* Case Studies Section */}
        <section className="mb-24" id="case-studies">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-[24px] md:text-[28px] text-[var(--text-primary)]">
              Real-world Case Studies
            </h2>
            <div className="h-px flex-1 bg-[var(--border)]"></div>
          </div>
          
          <div className="grid grid-cols-1 gap-12">
            {caseStudies.map((study) => (
              <WorkflowCard key={study.id} study={study} />
            ))}
          </div>
        </section>

        {/* Prompt Library Section */}
        <section className="mb-24" id="prompt-library">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-[24px] md:text-[28px] text-[var(--text-primary)]">
              Prompt Library & Cheat Sheet
            </h2>
            <div className="h-px flex-1 bg-[var(--border)]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promptLibrary.map((item) => (
              <PromptLibraryCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Call to action */}
        <footer className="bg-[var(--text-primary)] rounded-[var(--radius-xl)] p-8 md:p-12 text-center text-white">
          <h3 className="font-display text-[24px] md:text-[32px] mb-4">พร้อมจะเริ่มสร้าง Workflow ของคุณเองหรือยัง?</h3>
          <p className="text-[15px] text-gray-400 mb-8 max-w-[500px] mx-auto font-light">
            เริ่มเรียนรู้พื้นฐานและเทคนิคขั้นสูงในบทเรียนต่างๆ เพื่อนำ AI ไปประยุกต์ใช้กับงานเฉพาะทางของคุณ
          </p>
          <Link href="/#modules" className="btn-light">
            ดูบทเรียนทั้งหมด
          </Link>
        </footer>
      </div>
    </main>
  );
}

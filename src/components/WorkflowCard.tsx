import type { CaseStudy } from "@/types/workflows";

interface WorkflowCardProps {
  study: CaseStudy;
}

export default function WorkflowCard({ study }: WorkflowCardProps) {
  return (
    <div className="bg-white border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden transition-all hover:shadow-[var(--shadow-md)]">
      <div className="p-6 md:p-8">
        <h3 className="font-display text-[22px] md:text-[24px] text-[var(--text-primary)] mb-4">
          {study.title}
        </h3>
        
        <div className="mb-6">
          <div className="text-[11px] font-medium tracking-[0.05em] uppercase text-[var(--red)] mb-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)]"></span>
            ปัญหาเดิม
          </div>
          <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">
            {study.problem}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-[var(--surface)] rounded-[var(--radius-md)] p-4">
            <div className="text-[11px] font-medium tracking-[0.05em] uppercase text-[var(--text-tertiary)] mb-3">
              Before (ไม่ใช้ AI)
            </div>
            <div 
              className="text-[13px] text-[var(--text-secondary)] prose-sm prose-p:my-1 prose-li:my-0.5"
              dangerouslySetInnerHTML={{ __html: study.before }}
            />
          </div>
          
          <div className="bg-[var(--accent-light)] rounded-[var(--radius-md)] p-4 border border-[var(--accent-mid)]">
            <div className="text-[11px] font-medium tracking-[0.05em] uppercase text-[var(--accent)] mb-3">
              After (ใช้ AI)
            </div>
            <div 
              className="text-[13px] text-[var(--text-primary)] prose-sm prose-p:my-1 prose-li:my-0.5"
              dangerouslySetInnerHTML={{ __html: study.after }}
            />
          </div>
        </div>

        <div className="bg-[var(--green-light)] border border-[rgba(26,122,74,0.1)] rounded-[var(--radius-md)] p-4">
          <div className="text-[11px] font-medium tracking-[0.05em] uppercase text-[var(--green)] mb-1">
            ผลลัพธ์
          </div>
          <p className="text-[14px] font-medium text-[var(--text-primary)]">
            {study.result}
          </p>
        </div>
      </div>
    </div>
  );
}

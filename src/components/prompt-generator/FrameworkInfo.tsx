"use client";

import { memo } from "react";
import { PromptFramework } from "@/data/prompt-frameworks";

interface FrameworkInfoProps {
  framework: PromptFramework;
}

export const FrameworkInfo = memo(function FrameworkInfo({ framework }: FrameworkInfoProps) {
  return (
    <div className="p-5 bg-white rounded-[var(--radius-md)] border border-[var(--border)] flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex-1">
          <h4 className="text-[12px] font-bold text-[var(--green)] mb-1.5 flex items-center gap-1.5 uppercase tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]"></span>
            Good For
          </h4>
          <div className="flex flex-wrap gap-2">
            {framework.goodFor.map((item, i) => (
              <span key={i} className="text-[11px] bg-[var(--green-light)] text-[var(--green)] px-2 py-0.5 rounded-full font-medium">{item}</span>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <h4 className="text-[12px] font-bold text-[var(--red)] mb-1.5 flex items-center gap-1.5 uppercase tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)]"></span>
            Bad For
          </h4>
          <div className="flex flex-wrap gap-2">
            {framework.badFor.map((item, i) => (
              <span key={i} className="text-[11px] bg-[var(--red-light)] text-[var(--red)] px-2 py-0.5 rounded-full font-medium">{item}</span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="border-t border-[var(--border)] pt-4">
        <h4 className="text-[12px] font-bold text-[var(--accent)] mb-2 flex items-center gap-1.5 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"></span>
          ตัวอย่างการใช้งาน
        </h4>
        <div className="bg-[var(--off-white)] border border-[var(--border)] rounded-[var(--radius-md)] p-3.5">
          <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed font-light italic">
            "{framework.example}"
          </p>
        </div>
      </div>
    </div>
  );
});

"use client";

import { memo } from "react";
import { PromptFramework } from "@/data/prompt-frameworks";

interface FrameworkSelectorProps {
  frameworks: PromptFramework[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const FrameworkSelector = memo(function FrameworkSelector({ frameworks, selectedId, onSelect }: FrameworkSelectorProps) {
  return (
    <div>
      <label className="block text-[13px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-4">
        1. เลือก Framework
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {frameworks.map((f) => (
          <button
            key={f.id}
            onClick={() => onSelect(f.id)}
            className={`text-left p-4 rounded-[var(--radius-md)] border transition-all h-full flex flex-col ${
              selectedId === f.id
                ? "bg-white border-[var(--accent)] shadow-sm ring-1 ring-[var(--accent)]"
                : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--border-strong)]"
            }`}
          >
            <div className={`text-[14px] font-bold mb-1.5 ${selectedId === f.id ? "text-[var(--accent)]" : "text-[var(--text-primary)]"}`}>
              {f.name.split(' ')[0]} {/* Show only acronym for space */}
            </div>
            <div className="text-[12px] text-[var(--text-secondary)] leading-snug">
              {f.description.slice(0, 45)}...
            </div>
          </button>
        ))}
      </div>
    </div>
  );
});

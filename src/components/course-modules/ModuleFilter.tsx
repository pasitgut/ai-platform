"use client";

import { memo } from "react";

interface ModuleFilterProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
}

export const ModuleFilter = memo(function ModuleFilter({ currentFilter, onFilterChange }: ModuleFilterProps) {
  const levels = [
    { id: "all", label: "ทั้งหมด" },
    { id: "beginner", label: "ผู้เริ่มต้น" },
    { id: "intermediate", label: "ระดับกลาง" },
    { id: "advanced", label: "ขั้นสูง" },
  ];

  return (
    <div className="flex flex-wrap gap-1.5">
      {levels.map((level) => (
        <button
          key={level.id}
          onClick={() => onFilterChange(level.id)}
          className={`text-[12px] font-medium px-3.5 py-1.5 rounded-[20px] border border-[var(--border-strong)] transition-all ${
            currentFilter === level.id 
              ? "bg-[var(--text-primary)] text-white border-[var(--text-primary)]" 
              : "bg-transparent text-[var(--text-secondary)] hover:bg-white"
          }`}
        >
          {level.label}
        </button>
      ))}
    </div>
  );
});

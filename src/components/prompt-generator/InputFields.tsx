"use client";

import { memo } from "react";
import { PromptFramework } from "@/data/prompt-frameworks";

interface InputFieldsProps {
  framework: PromptFramework;
  inputs: Record<string, string>;
  onInputChange: (id: string, value: string) => void;
}

const FieldItem = memo(function FieldItem({ 
  id, 
  label, 
  value, 
  placeholder, 
  description, 
  onInputChange 
}: { 
  id: string; 
  label: string; 
  value: string; 
  placeholder: string; 
  description: string; 
  onInputChange: (id: string, value: string) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label htmlFor={id} className="text-[14px] font-semibold text-[var(--text-primary)]">
          {label}
        </label>
        <span className="text-[11px] text-[var(--text-tertiary)]">{value.length} ตัวอักษร</span>
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onInputChange(id, e.target.value)}
        placeholder={placeholder}
        rows={2}
        className="w-full bg-[var(--off-white)] border border-[var(--border)] rounded-[var(--radius-md)] px-4 py-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-mid)] focus:border-[var(--accent)] transition-all resize-none leading-relaxed"
      />
      <p className="mt-1.5 text-[11px] text-[var(--text-tertiary)] italic">
        {description}
      </p>
    </div>
  );
});

export const InputFields = memo(function InputFields({ framework, inputs, onInputChange }: InputFieldsProps) {
  return (
    <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-6 shadow-sm">
      <h3 className="text-[13px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-5 flex items-center justify-between">
        3. ปรับแต่งรายละเอียด
        <span className="text-[11px] font-normal lowercase opacity-60 italic">ข้อมูลจะอัปเดตไปที่ Preview สดๆ</span>
      </h3>
      <div className="space-y-6">
        {framework.inputs.map((input) => (
          <FieldItem
            key={input.id}
            id={input.id}
            label={input.label}
            value={inputs[input.id] || ""}
            placeholder={input.placeholder}
            description={input.description}
            onInputChange={onInputChange}
          />
        ))}
      </div>
    </div>
  );
});

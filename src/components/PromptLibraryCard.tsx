"use client";

import type { PromptLibraryItem } from "@/types/workflows";

import { useState } from "react";


interface PromptLibraryCardProps {
  item: PromptLibraryItem;
}

export default function PromptLibraryCard({ item }: PromptLibraryCardProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(item.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-[var(--border)] rounded-[var(--radius-lg)] p-6 transition-all hover:border-[var(--border-strong)] flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
          {item.category}
        </h3>
        <span className="text-[12px] text-[var(--text-tertiary)] bg-[var(--surface)] px-2 py-0.5 rounded-full">
          Prompt Template
        </span>
      </div>
      
      <p className="text-[13px] text-[var(--text-secondary)] mb-4 leading-[1.6] flex-grow">
        {item.description}
      </p>

      <div className="relative group mt-auto">
        <div className="bg-[var(--surface)] rounded-[var(--radius-md)] p-4 pr-12 text-[13px] text-[var(--text-primary)] font-mono leading-[1.5] border border-[var(--border)] overflow-x-auto whitespace-pre-wrap">
          {item.prompt}
        </div>
        <button
          onClick={copyToClipboard}
          className="absolute top-2 right-2 p-2 rounded-md bg-white border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          aria-label={`Copy prompt for ${item.category}`}
        >
          {copied ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--green)]">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          )}
        </button>
      </div>
      {copied && (
        <p className="text-[11px] text-[var(--green)] mt-2 font-medium" aria-live="polite">คัดลอกลง Clipboard แล้ว!</p>
      )}
    </div>
  );
}

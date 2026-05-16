"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-[100] bg-[rgba(250,250,248,0.92)] backdrop-blur-[12px] border-bottom border-[var(--border)]">
      <div className="max-w-[1100px] mx-auto px-6 h-[60px] flex items-center justify-between gap-4">
        <Link href="/" className="font-display text-[18px] text-[var(--text-primary)] no-underline flex-shrink-0">
          AI Course
        </Link>
        <ul className="hidden md:flex items-center gap-1 list-none">
          <li><Link href="/#modules" className="text-[13px] text-[var(--text-secondary)] no-underline px-3 py-1.5 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)]">หลักสูตร</Link></li>
          <li><Link href="/workflows" className="text-[13px] text-[var(--text-secondary)] no-underline px-3 py-1.5 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)] font-medium">Workflows</Link></li>
          <li><Link href="/prompt-generator" className="text-[13px] text-[var(--text-secondary)] no-underline px-3 py-1.5 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)] font-medium">Prompt Generator</Link></li>
          <li><Link href="/#tips" className="text-[13px] text-[var(--text-secondary)] no-underline px-3 py-1.5 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)]">เคล็ดลับ</Link></li>
          <li><Link href="/#bonus" className="text-[13px] text-[var(--text-secondary)] no-underline px-3 py-1.5 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)]">Bonus</Link></li>
          <li className="ml-2">
            <Link href="/#modules" className="bg-[var(--text-primary)] text-white font-medium text-[13px] px-4 py-2 rounded-[var(--radius-sm)] no-underline transition-colors hover:bg-[#333]">
              เริ่มเรียน →
            </Link>
          </li>
        </ul>
        <button 
          className="md:hidden p-2 text-[var(--text-primary)]" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="เปิดเมนู"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}/>
          </svg>
        </button>
      </div>
      {/* Mobile Menu */}
      <div className={`${isOpen ? 'flex' : 'hidden'} md:hidden flex-col bg-[var(--off-white)] border-b border-[var(--border)] px-6 py-3 pb-5 gap-1`}>
        <Link href="/#modules" onClick={() => setIsOpen(false)} className="text-[14px] text-[var(--text-secondary)] no-underline py-2.5 border-b border-[var(--border)]">หลักสูตร</Link>
        <Link href="/workflows" onClick={() => setIsOpen(false)} className="text-[14px] text-[var(--text-secondary)] no-underline py-2.5 border-b border-[var(--border)] font-medium">Workflows</Link>
        <Link href="/prompt-generator" onClick={() => setIsOpen(false)} className="text-[14px] text-[var(--text-secondary)] no-underline py-2.5 border-b border-[var(--border)] font-medium text-[var(--accent)]">Prompt Generator</Link>
        <Link href="/#tips" onClick={() => setIsOpen(false)} className="text-[14px] text-[var(--text-secondary)] no-underline py-2.5 border-b border-[var(--border)]">เคล็ดลับ</Link>
        <Link href="/#bonus" onClick={() => setIsOpen(false)} className="text-[14px] text-[var(--text-secondary)] no-underline py-2.5">Bonus</Link>
      </div>
    </nav>
  );
}

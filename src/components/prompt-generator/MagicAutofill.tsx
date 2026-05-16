"use client";

import { useState, memo } from "react";
import { generateAutofill } from "@/actions/autofill";

interface MagicAutofillProps {
  selectedId: string;
  onAutofill: (result: Record<string, string>) => void;
}

export const MagicAutofill = memo(function MagicAutofill({ selectedId, onAutofill }: MagicAutofillProps) {
  const [magicIdea, setMagicIdea] = useState("");
  const [isAutofilling, setIsAutofilling] = useState(false);

  const handleAutofill = async () => {
    if (!magicIdea.trim() || isAutofilling) return;

    setIsAutofilling(true);
    try {
      const result = await generateAutofill(magicIdea, selectedId);
      onAutofill(result);
    } catch (error) {
      console.error("Autofill failed:", error);
      alert("เกิดข้อผิดพลาดในการเสก Prompt กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsAutofilling(false);
    }
  };

  return (
    <div className="bg-white rounded-[var(--radius-xl)] border-2 border-[var(--accent-mid)] p-6 shadow-[var(--shadow-sm)] relative overflow-hidden">
      <div className="absolute top-0 right-0 p-3">
        <span className="bg-[var(--accent-light)] text-[var(--accent)] text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full border border-[var(--accent-mid)]">
          AI Powered
        </span>
      </div>
      
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[#6366f1] flex items-center justify-center shadow-md">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
        </div>
        <div>
          <h3 className="font-display text-[18px] text-[var(--text-primary)] leading-none">2. Magic Autofill</h3>
          <p className="text-[12px] text-[var(--text-secondary)] mt-0.5">ใส่ไอเดียสั้นๆ แล้วให้ AI ช่วยกระจายลงฟอร์ม</p>
        </div>
      </div>

      <div className="flex flex-col sm:grid sm:grid-cols-4 gap-3">
        <div className="sm:col-span-3 relative">
          <input
            type="text"
            value={magicIdea}
            onChange={(e) => setMagicIdea(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAutofill()}
            placeholder="เช่น อยากได้โพสต์โปรโมตคอร์สเรียน AI..."
            className="w-full bg-[var(--off-white)] border border-[var(--border)] rounded-[var(--radius-md)] pl-4 pr-10 py-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-mid)] focus:border-[var(--accent)] transition-all"
            disabled={isAutofilling}
          />
          {magicIdea && !isAutofilling && (
            <button onClick={() => setMagicIdea("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          )}
        </div>
        <button
          onClick={handleAutofill}
          disabled={!magicIdea.trim() || isAutofilling}
          className={`sm:col-span-1 flex items-center justify-center gap-2 px-4 py-3 rounded-[var(--radius-md)] font-medium text-[14px] transition-all whitespace-nowrap ${
            !magicIdea.trim() || isAutofilling
            ? "bg-[var(--surface)] text-[var(--text-tertiary)] cursor-not-allowed"
            : "bg-[var(--accent)] text-white hover:shadow-md hover:-translate-y-0.5"
          }`}
        >
          {isAutofilling ? <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : "✨ เสก"}
        </button>
      </div>
    </div>
  );
});

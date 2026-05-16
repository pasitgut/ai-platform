"use client";

import { useState, useMemo, memo } from "react";
import { 
  estimateTokens, 
  getTokenColorClass, 
  getTokenLabel, 
  getTokenProgressBarColor 
} from "@/lib/utils";

interface LivePreviewProps {
  prompt: string;
  hasInputs: boolean;
}

export const LivePreview = memo(function LivePreview({ prompt, hasInputs }: LivePreviewProps) {
  const [copied, setCopied] = useState(false);
  
  const tokenCount = useMemo(() => estimateTokens(prompt), [prompt]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const colorClass = useMemo(() => getTokenColorClass(tokenCount), [tokenCount]);
  const label = useMemo(() => getTokenLabel(tokenCount), [tokenCount]);
  const progressBarColor = useMemo(() => getTokenProgressBarColor(tokenCount), [tokenCount]);
  const progressWidth = useMemo(() => `${Math.min((tokenCount / 1000) * 100, 100)}%`, [tokenCount]);

  return (
    <div className="lg:sticky lg:top-[90px]">
      <div className="bg-[#1a1916] rounded-[var(--radius-xl)] p-6 shadow-2xl flex flex-col h-[calc(100vh-140px)] min-h-[550px] border border-white/5 relative overflow-hidden">
        
        {/* Glossy Overlay effect */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        
        {/* Header Area */}
        <div className="flex flex-col gap-4 mb-6 relative z-10">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-display text-[22px] flex items-center gap-2.5">
              Live Preview
              <span className="flex h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
            </h3>
            
            {/* Copy Button */}
            <button
              onClick={copyToClipboard}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[12px] font-bold uppercase tracking-wider transition-all ${
                copied 
                ? "bg-[var(--green)] text-white" 
                : "bg-white/10 text-white/90 hover:bg-white hover:text-black shadow-lg"
              }`}
            >
              {copied ? "COPIED!" : "COPY PROMPT"}
            </button>
          </div>
          
          {/* Token Counter Tier Bar */}
          <div className={`p-3 rounded-xl border transition-all ${colorClass}`}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>
                <span className="text-[12px] font-bold tracking-tight">~{tokenCount} Tokens</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-80">{label}</span>
            </div>
            {/* Progress Bar for Token Status */}
            <div className="w-full h-1.5 bg-black/20 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 rounded-full ${progressBarColor}`}
                style={{ width: progressWidth }}
              />
            </div>
          </div>
        </div>
        
        {/* Code-like Preview Window */}
        <div className="bg-black/40 rounded-xl p-6 flex-1 overflow-y-auto relative border border-white/5 scrollbar-thin scrollbar-thumb-white/10">
          <pre className="text-[#e2e2e2] text-[15px] leading-[1.8] whitespace-pre-wrap font-mono">
            {prompt || "// เริ่มกรอกข้อมูลเพื่อประกอบร่าง Prompt..."}
          </pre>
          {!hasInputs && !prompt.includes(': ') && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-white/10 text-[14px] font-medium tracking-wide">Waiting for components...</p>
            </div>
          )}
        </div>
        
        {/* Educational Footnote */}
        <div className="mt-6 flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10 shrink-0">
          <div className="w-5 h-5 rounded-full bg-[var(--accent)] flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-white shadow-lg">i</div>
          <p className="text-[12px] text-white/50 leading-relaxed">
            <strong className="text-white/80 font-bold uppercase text-[10px] tracking-wider block mb-0.5">Knowledge Link: Token Optimization</strong>
            พยายามคุมให้แถบเป็น <span className="text-[#86efac] font-bold">สีเขียว</span> เพื่อให้ AI ไม่สับสนและประหยัดค่า Context ซึ่งเป็นหัวใจสำคัญของ AI-First Mindset ที่เราเรียนกันครับ
          </p>
        </div>

      </div>
    </div>
  );
});

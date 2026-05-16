"use client";

import { useState } from "react";
import { promptFrameworks } from "@/data/prompt-frameworks";

export default function PromptGenerator() {
  const [selectedId, setSelectedId] = useState(promptFrameworks[0].id);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const activeFramework = promptFrameworks.find((f) => f.id === selectedId) || promptFrameworks[0];

  const handleFrameworkChange = (id: string) => {
    setSelectedId(id);
    setInputs({});
    setCopied(false);
  };

  const handleInputChange = (id: string, value: string) => {
    setInputs((prev) => ({ ...prev, [id]: value }));
    setCopied(false);
  };

  const generatedPrompt = activeFramework.template(inputs);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Framework Selection & Info */}
        <div className="lg:col-span-4 space-y-8">
          <div>
            <label className="block text-[13px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-4">
              เลือก Framework
            </label>
            <div className="space-y-2">
              {promptFrameworks.map((f) => (
                <button
                  key={f.id}
                  onClick={() => handleFrameworkChange(f.id)}
                  className={`w-full text-left p-4 rounded-[var(--radius-md)] border transition-all ${
                    selectedId === f.id
                      ? "bg-white border-[var(--accent)] shadow-md"
                      : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className={`text-[15px] font-medium mb-1 ${selectedId === f.id ? "text-[var(--accent)]" : "text-[var(--text-primary)]"}`}>
                    {f.name}
                  </div>
                  <div className="text-[13px] text-[var(--text-secondary)] leading-snug">
                    {f.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 bg-white rounded-[var(--radius-lg)] border border-[var(--border)] space-y-6">
            <div>
              <h4 className="text-[14px] font-bold text-[var(--green)] mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]"></span>
                เหมาะสำหรับ
              </h4>
              <ul className="space-y-1.5">
                {activeFramework.goodFor.map((item, i) => (
                  <li key={i} className="text-[13px] text-[var(--text-secondary)] pl-3.5 relative before:content-['•'] before:absolute before:left-0 before:text-[var(--text-tertiary)]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[14px] font-bold text-[var(--red)] mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)]"></span>
                ไม่เหมาะสำหรับ
              </h4>
              <ul className="space-y-1.5">
                {activeFramework.badFor.map((item, i) => (
                  <li key={i} className="text-[13px] text-[var(--text-secondary)] pl-3.5 relative before:content-['•'] before:absolute before:left-0 before:text-[var(--text-tertiary)]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[var(--border)]">
              <h4 className="text-[13px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">
                ตัวอย่างจริง
              </h4>
              <div className="text-[13px] text-[var(--text-secondary)] italic leading-relaxed bg-[var(--off-white)] p-4 rounded-[var(--radius-sm)] border border-[var(--border)]">
                &ldquo;{activeFramework.example}&rdquo;
              </div>
            </div>
          </div>
        </div>

        {/* Right: Dynamic Form & Result */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-8 shadow-sm">
            <h3 className="font-display text-[24px] mb-6">กรอกข้อมูลเพื่อสร้าง Prompt</h3>
            <div className="space-y-6">
              {activeFramework.inputs.map((input) => (
                <div key={input.id}>
                  <label htmlFor={input.id} className="block text-[14px] font-medium text-[var(--text-primary)] mb-1.5">
                    {input.label}
                  </label>
                  <textarea
                    id={input.id}
                    value={inputs[input.id] || ""}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    placeholder={input.placeholder}
                    rows={2}
                    className="w-full bg-[var(--off-white)] border border-[var(--border)] rounded-[var(--radius-md)] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-mid)] focus:border-[var(--accent)] transition-all resize-none"
                  />
                  <p className="mt-1.5 text-[12px] text-[var(--text-tertiary)]">
                    {input.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[var(--text-primary)] rounded-[var(--radius-xl)] p-8 shadow-lg overflow-hidden relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-display text-[20px]">Prompt ที่ได้</h3>
              <button
                onClick={copyToClipboard}
                className={`flex items-center gap-2 px-4 py-2 rounded-[var(--radius-md)] text-[13px] font-medium transition-all ${
                  copied 
                  ? "bg-[var(--green)] text-white" 
                  : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                {copied ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    คัดลอกแล้ว!
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    คัดลอก Prompt
                  </>
                )}
              </button>
            </div>
            <div className="bg-black/20 rounded-[var(--radius-md)] p-6 min-h-[120px] relative group">
              <pre className="text-white/90 text-[15px] leading-relaxed whitespace-pre-wrap font-mono">
                {generatedPrompt}
              </pre>
            </div>
            <div className="mt-6 flex items-start gap-3 bg-white/5 rounded-[var(--radius-md)] p-4 border border-white/10">
              <div className="w-5 h-5 rounded-full bg-[var(--accent)] flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold text-white">i</div>
              <p className="text-[13px] text-white/50 leading-relaxed">
                <strong className="text-white/80">Pro Tip:</strong> คุณสามารถนำ Prompt นี้ไปวางใน ChatGPT, Claude หรือ Gemini เพื่อเริ่มทำงานได้ทันที หากผลลัพธ์ยังไม่ถูกใจ สามารถกลับมาแก้ข้อมูลในฟอร์มด้านบนได้
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

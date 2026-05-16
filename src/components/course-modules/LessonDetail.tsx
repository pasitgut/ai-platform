"use client";

import { memo } from "react";
import { Lesson } from "@/lib/course";
import { sanitize } from "@/lib/utils";

interface LessonDetailProps {
  lesson: Lesson;
  moduleNum: number;
  expandedPoints: Record<string, boolean>;
  onTogglePoint: (pointTitle: string) => void;
}

export const LessonDetail = memo(function LessonDetail({ lesson, moduleNum, expandedPoints, onTogglePoint }: LessonDetailProps) {
  return (
    <div className="p-7 md:p-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--text-tertiary)] mb-3.5">เนื้อหา</div>
          <ul className="flex flex-col gap-3">
            {lesson.content.map((c, i) => {
              const key = `${moduleNum}-${lesson.title}-${c.title}`;
              const isExpanded = expandedPoints[key];
              const hasDetails = c.details.length > 0;

              return (
                <li key={i} className={`border border-transparent rounded-[var(--radius-md)] transition-all ${isExpanded ? "border-[var(--border)] bg-[var(--off-white)] p-1" : ""}`}>
                  <button
                    disabled={!hasDetails}
                    onClick={() => onTogglePoint(c.title)}
                    className={`w-full flex gap-2.5 items-start text-left p-1.5 rounded-[var(--radius-sm)] transition-colors ${
                      hasDetails ? "cursor-pointer hover:bg-[var(--surface)]" : "cursor-default"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 transition-colors ${isExpanded ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"}`} />
                    <div className="flex-1">
                      <div className={`text-[14px] text-[var(--text-secondary)] leading-[1.6] transition-colors ${isExpanded ? "text-[var(--text-primary)] font-medium" : "font-light"}`}>
                        {c.title}
                        {hasDetails && (
                          <span className={`ml-2 text-[10px] uppercase tracking-wider text-[var(--accent)] font-medium transition-opacity ${isExpanded ? "opacity-0" : "opacity-60"}`}>
                            [ คลิกดูเพิ่ม ]
                          </span>
                        )}
                      </div>
                    </div>
                    {hasDetails && (
                      <svg 
                        className={`w-4 h-4 text-[var(--text-tertiary)] mt-1 shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/>
                      </svg>
                    )}
                  </button>
                  {isExpanded && hasDetails && (
                    <div className="px-5 pb-4 pt-2 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div 
                        className="prose prose-sm prose-neutral max-w-none text-[13px] text-[var(--text-secondary)] font-light leading-relaxed
                          prose-headings:text-[14px] prose-headings:font-medium prose-headings:text-[var(--text-primary)] prose-headings:mb-2 prose-headings:mt-4
                          prose-p:mb-3 prose-p:mt-0
                          prose-strong:font-medium prose-strong:text-[var(--text-primary)]
                          prose-ul:my-2 prose-li:my-0.5
                          prose-img:rounded-[var(--radius-md)] prose-img:my-4 prose-img:border prose-img:border-[var(--border)]"
                        dangerouslySetInnerHTML={{ __html: sanitize(c.details) }} 
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          {lesson.promptExample && (
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] p-4 md:p-4.5">
              <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--text-tertiary)] mb-2.5">ตัวอย่าง prompt</div>
              <div className="flex items-start gap-2 mb-2">
                <span className="text-[10px] font-semibold bg-[var(--red-light)] text-[var(--red)] px-1.5 py-0.5 rounded shrink-0">แย่</span>
                <span className="text-[13px] text-[var(--text-secondary)] italic font-light leading-relaxed">{lesson.promptExample.bad}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[10px] font-semibold bg-[var(--green-light)] text-[var(--green)] px-1.5 py-0.5 rounded shrink-0">ดี</span>
                <span className="text-[13px] text-[var(--text-secondary)] italic font-light leading-relaxed">{lesson.promptExample.good}</span>
              </div>
            </div>
          )}
          
          {lesson.demos.length > 0 && (
            <div className="bg-[#fffdf5] border border-[#e8e0c0] border-l-3 border-l-[var(--amber)] rounded-[var(--radius-md)] p-4.5">
              <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--amber)] mb-2">Demo ในบทเรียน</div>
              <ul className="flex flex-col gap-1.5">
                {lesson.demos.map((d, i) => (
                  <li key={i} className="text-[13px] text-[var(--text-secondary)] flex items-center gap-2 font-light">
                    <span className="w-4 h-px bg-[var(--border-strong)] shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {lesson.tools.length > 0 && (
            <div className="bg-[var(--accent-light)] border border-[var(--accent-mid)] rounded-[var(--radius-md)] p-4.5">
              <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--accent)] mb-2.5">Tools ที่ใช้</div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.tools.map((t, i) => (
                  <span key={i} className="bg-white text-[var(--accent)] text-[12px] border border-[var(--accent-mid)] px-2.5 py-1 rounded-[20px] font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="bg-[var(--surface)] border border-[var(--border)] border-l-3 border-l-[var(--green)] rounded-[var(--radius-md)] p-4.5">
            <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--green)] mb-2">✦ ลองทำได้เลย</div>
            <div 
              className="prose prose-sm prose-neutral max-w-none text-[14px] text-[var(--text-secondary)] font-light leading-relaxed
                prose-p:my-0 prose-strong:font-medium prose-strong:text-[var(--text-primary)]"
              dangerouslySetInnerHTML={{ __html: sanitize(lesson.takeaway) }} 
            />

          </div>
        </div>
      </div>
    </div>
  );
});

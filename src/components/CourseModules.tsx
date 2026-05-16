"use client";

import { useState } from "react";
import { ModuleData } from "@/lib/course";

interface Props {
  modules: ModuleData[];
}

export default function CourseModules({ modules }: Props) {
  const [filter, setFilter] = useState("all");
  const [activeModule, setActiveModule] = useState<number | null>(null);
  const [activeLessonTabs, setActiveLessonTabs] = useState<Record<number, number>>({});
  const [expandedPoints, setExpandedPoints] = useState<Record<string, boolean>>({});

  const filteredModules = modules.filter(m => filter === "all" || m.level === filter);

  const toggleModule = (num: number) => {
    setActiveModule(activeModule === num ? null : num);
  };

  const switchTab = (moduleNum: number, lessonIdx: number) => {
    setActiveLessonTabs(prev => ({ ...prev, [moduleNum]: lessonIdx }));
  };

  const togglePoint = (moduleNum: number, lessonTitle: string, pointTitle: string) => {
    const key = `${moduleNum}-${lessonTitle}-${pointTitle}`;
    setExpandedPoints(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="bg-[var(--surface)] border-y border-[var(--border)]" id="modules">
      <div className="max-w-[1100px] mx-auto px-6 py-18">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--text-tertiary)] mb-3">หลักสูตร</div>
            <h2 className="font-display text-[28px] md:text-[38px] leading-[1.2] text-[var(--text-primary)] mb-4">เนื้อหาทั้งหมด</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["all", "beginner", "intermediate", "advanced"].map(level => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`text-[12px] font-medium px-3.5 py-1.5 rounded-[20px] border border-[var(--border-strong)] transition-all ${
                  filter === level ? "bg-[var(--text-primary)] text-white border-[var(--text-primary)]" : "bg-transparent text-[var(--text-secondary)] hover:bg-white"
                }`}
              >
                {level === "all" ? "ทั้งหมด" : level === "beginner" ? "ผู้เริ่มต้น" : level === "intermediate" ? "ระดับกลาง" : "ขั้นสูง"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {filteredModules.map(mod => {
            const isActive = activeModule === mod.num;
            const activeTabIdx = activeLessonTabs[mod.num] || 0;
            const currentLesson = mod.lessons[activeTabIdx];

            return (
              <div key={mod.num} className={`bg-white border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden transition-all ${isActive ? "shadow-[var(--shadow-md)]" : ""}`}>
                <button
                  onClick={() => toggleModule(mod.num)}
                  className="w-full flex items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--off-white)]"
                >
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-medium flex-shrink-0"
                    style={{ backgroundColor: mod.color, color: mod.textColor }}
                  >
                    {mod.num}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-[15px] font-medium text-[var(--text-primary)] mb-0.5 truncate">{mod.title}</span>
                    <span className="block text-[12px] text-[var(--text-tertiary)] truncate">{mod.subtitle}</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
                    <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-[20px] ${
                      mod.level === 'beginner' ? 'bg-[var(--green-light)] text-[var(--green)]' :
                      mod.level === 'intermediate' ? 'bg-[var(--amber-light)] text-[var(--amber)]' :
                      'bg-[var(--accent-light)] text-[var(--accent)]'
                    }`}>
                      {mod.level === 'beginner' ? 'ผู้เริ่มต้น' : mod.level === 'intermediate' ? 'ระดับกลาง' : 'ขั้นสูง'}
                    </span>
                    <span className="text-[12px] text-[var(--text-tertiary)]">{mod.time}</span>
                  </div>
                  <svg 
                    className={`w-5 h-5 text-[var(--text-tertiary)] transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/>
                  </svg>
                </button>

                {isActive && (
                  <div className="border-t border-[var(--border)]">
                    <div className="flex border-b border-[var(--border)] overflow-x-auto scrollbar-hide">
                      {mod.lessons.map((lesson, idx) => (
                        <button
                          key={idx}
                          onClick={() => switchTab(mod.num, idx)}
                          className={`px-5 py-3 text-[13px] whitespace-nowrap border-b-2 transition-all ${
                            activeTabIdx === idx ? "text-[var(--text-primary)] border-[var(--text-primary)] font-medium" : "text-[var(--text-tertiary)] border-transparent hover:text-[var(--text-secondary)]"
                          }`}
                        >
                          {lesson.title}
                        </button>
                      ))}
                    </div>
                    
                    <div className="p-7 md:p-6 animate-in fade-in duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <div>
                          <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--text-tertiary)] mb-3.5">เนื้อหา</div>
                          <ul className="flex flex-col gap-3">
                            {currentLesson.content.map((c, i) => {
                              const key = `${mod.num}-${currentLesson.title}-${c.title}`;
                              const isExpanded = expandedPoints[key];
                              const hasDetails = c.details.length > 0;

                              return (
                                <li key={i} className={`border border-transparent rounded-[var(--radius-md)] transition-all ${isExpanded ? "border-[var(--border)] bg-[var(--off-white)] p-1" : ""}`}>
                                  <button
                                    disabled={!hasDetails}
                                    onClick={() => togglePoint(mod.num, currentLesson.title, c.title)}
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
                                        dangerouslySetInnerHTML={{ __html: c.details }} 
                                      />
                                    </div>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                        <div className="flex flex-col gap-4">
                          {currentLesson.promptExample && (
                            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] p-4 md:p-4.5">
                              <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--text-tertiary)] mb-2.5">ตัวอย่าง prompt</div>
                              <div className="flex items-start gap-2 mb-2">
                                <span className="text-[10px] font-semibold bg-[var(--red-light)] text-[var(--red)] px-1.5 py-0.5 rounded shrink-0">แย่</span>
                                <span className="text-[13px] text-[var(--text-secondary)] italic font-light leading-relaxed">{currentLesson.promptExample.bad}</span>
                              </div>
                              <div className="flex items-start gap-2">
                                <span className="text-[10px] font-semibold bg-[var(--green-light)] text-[var(--green)] px-1.5 py-0.5 rounded shrink-0">ดี</span>
                                <span className="text-[13px] text-[var(--text-secondary)] italic font-light leading-relaxed">{currentLesson.promptExample.good}</span>
                              </div>
                            </div>
                          )}
                          
                          {currentLesson.demos.length > 0 && (
                            <div className="bg-[#fffdf5] border border-[#e8e0c0] border-l-3 border-l-[var(--amber)] rounded-[var(--radius-md)] p-4.5">
                              <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--amber)] mb-2">Demo ในบทเรียน</div>
                              <ul className="flex flex-col gap-1.5">
                                {currentLesson.demos.map((d, i) => (
                                  <li key={i} className="text-[13px] text-[var(--text-secondary)] flex items-center gap-2 font-light">
                                    <span className="w-4 h-px bg-[var(--border-strong)] shrink-0" />
                                    {d}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {currentLesson.tools.length > 0 && (
                            <div className="bg-[var(--accent-light)] border border-[var(--accent-mid)] rounded-[var(--radius-md)] p-4.5">
                              <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--accent)] mb-2.5">Tools ที่ใช้</div>
                              <div className="flex flex-wrap gap-1.5">
                                {currentLesson.tools.map((t, i) => (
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
                              dangerouslySetInnerHTML={{ __html: currentLesson.takeaway }} 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { memo, useCallback } from "react";
import { ModuleData } from "@/lib/course";
import { LessonDetail } from "./LessonDetail";

interface ModuleItemProps {
  module: ModuleData;
  isActive: boolean;
  activeLessonIdx: number;
  expandedPoints: Record<string, boolean>;
  onToggle: (num: number) => void;
  onSwitchLesson: (num: number, idx: number) => void;
  onTogglePoint: (num: number, lessonTitle: string, pointTitle: string) => void;
}

export const ModuleItem = memo(function ModuleItem({
  module,
  isActive,
  activeLessonIdx,
  expandedPoints,
  onToggle,
  onSwitchLesson,
  onTogglePoint
}: ModuleItemProps) {
  const currentLesson = module.lessons[activeLessonIdx];

  const handleToggle = useCallback(() => {
    onToggle(module.num);
  }, [onToggle, module.num]);

  const handleSwitchLesson = useCallback((idx: number) => {
    onSwitchLesson(module.num, idx);
  }, [onSwitchLesson, module.num]);

  const handleTogglePoint = useCallback((pointTitle: string) => {
    onTogglePoint(module.num, currentLesson.title, pointTitle);
  }, [onTogglePoint, module.num, currentLesson.title]);

  return (
    <div className={`bg-white border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden transition-all ${isActive ? "shadow-[var(--shadow-md)]" : ""}`}>
      <button
        onClick={handleToggle}
        className="w-full flex items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--off-white)]"
      >
        <div 
          className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-medium flex-shrink-0"
          style={{ backgroundColor: module.color, color: module.textColor }}
        >
          {module.num}
        </div>
        <div className="flex-1 min-w-0">
          <span className="block text-[15px] font-medium text-[var(--text-primary)] mb-0.5 truncate">{module.title}</span>
          <span className="block text-[12px] text-[var(--text-tertiary)] truncate">{module.subtitle}</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
          <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-[20px] ${
            module.level === 'beginner' ? 'bg-[var(--green-light)] text-[var(--green)]' :
            module.level === 'intermediate' ? 'bg-[var(--amber-light)] text-[var(--amber)]' :
            'bg-[var(--accent-light)] text-[var(--accent)]'
          }`}>
            {module.level === 'beginner' ? 'ผู้เริ่มต้น' : module.level === 'intermediate' ? 'ระดับกลาง' : 'ขั้นสูง'}
          </span>
          <span className="text-[12px] text-[var(--text-tertiary)]">{module.time}</span>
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
            {module.lessons.map((lesson, idx) => (
              <button
                key={idx}
                onClick={() => handleSwitchLesson(idx)}
                className={`px-5 py-3 text-[13px] whitespace-nowrap border-b-2 transition-all ${
                  activeLessonIdx === idx ? "text-[var(--text-primary)] border-[var(--text-primary)] font-medium" : "text-[var(--text-tertiary)] border-transparent hover:text-[var(--text-secondary)]"
                }`}
              >
                {lesson.title}
              </button>
            ))}
          </div>
          
          <LessonDetail 
            lesson={currentLesson}
            moduleNum={module.num}
            expandedPoints={expandedPoints}
            onTogglePoint={handleTogglePoint}
          />
        </div>
      )}
    </div>
  );
});

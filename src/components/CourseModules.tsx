"use client";

import { useState, useMemo, useCallback } from "react";
import { ModuleData } from "@/lib/course";
import { ModuleFilter } from "./course-modules/ModuleFilter";
import { ModuleItem } from "./course-modules/ModuleItem";

interface Props {
  modules: ModuleData[];
}

export default function CourseModules({ modules }: Props) {
  const [filter, setFilter] = useState("all");
  const [activeModule, setActiveModule] = useState<number | null>(null);
  const [activeLessonTabs, setActiveLessonTabs] = useState<Record<number, number>>({});
  const [expandedPoints, setExpandedPoints] = useState<Record<string, boolean>>({});

  const filteredModules = useMemo(() => {
    return modules.filter(m => filter === "all" || m.level === filter);
  }, [modules, filter]);

  const handleToggleModule = useCallback((num: number) => {
    setActiveModule(prev => (prev === num ? null : num));
  }, []);

  const handleSwitchTab = useCallback((moduleNum: number, lessonIdx: number) => {
    setActiveLessonTabs(prev => ({ ...prev, [moduleNum]: lessonIdx }));
  }, []);

  const handleTogglePoint = useCallback((moduleNum: number, lessonTitle: string, pointTitle: string) => {
    const key = `${moduleNum}-${lessonTitle}-${pointTitle}`;
    setExpandedPoints(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return (
    <section className="bg-[var(--surface)] border-y border-[var(--border)]" id="modules">
      <div className="max-w-[1100px] mx-auto px-6 py-18">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--text-tertiary)] mb-3">หลักสูตร</div>
            <h2 className="font-display text-[28px] md:text-[38px] leading-[1.2] text-[var(--text-primary)] mb-4">เนื้อหาทั้งหมด</h2>
          </div>
          <ModuleFilter 
            currentFilter={filter} 
            onFilterChange={setFilter} 
          />
        </div>

        <div className="flex flex-col gap-2">
          {filteredModules.map(mod => (
            <ModuleItem 
              key={mod.num}
              module={mod}
              isActive={activeModule === mod.num}
              activeLessonIdx={activeLessonTabs[mod.num] || 0}
              expandedPoints={expandedPoints}
              onToggle={handleToggleModule}
              onSwitchLesson={handleSwitchTab}
              onTogglePoint={handleTogglePoint}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

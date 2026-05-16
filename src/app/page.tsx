import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Outcomes from "@/components/Outcomes";
import CourseModules from "@/components/CourseModules";
import Tips from "@/components/Tips";
import Bonus from "@/components/Bonus";
import { getCourseData } from "@/lib/course";

export default async function Home() {
  const courseData = await getCourseData();

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <hr className="max-w-[1100px] mx-auto border-0 border-t border-[var(--border)]" />
      <Outcomes />
      <hr className="max-w-[1100px] mx-auto border-0 border-t border-[var(--border)]" />
      <CourseModules modules={courseData} />
      <hr className="max-w-[1100px] mx-auto border-0 border-t border-[var(--border)]" />
      <Tips />
      <hr className="max-w-[1100px] mx-auto border-0 border-t border-[var(--border)]" />
      <Bonus />
      
      {/* CTA Section */}
      <section className="bg-[var(--text-primary)] py-20 px-6 text-center">
        <div className="max-w-[560px] mx-auto">
          <h2 className="font-display text-[28px] md:text-[38px] text-white mb-4 leading-[1.2]">
            พร้อมเริ่มใช้ AI<br />อย่างมืออาชีพแล้วหรือยัง?
          </h2>
          <p className="text-[16px] text-white/60 mb-8 font-light">
            ทุกโมดูลออกแบบให้ใช้งานได้จริง ไม่ต้องรู้โค้ด ไม่ต้องมีพื้นฐาน Tech
          </p>
          <a href="#modules" className="btn-light">เริ่มเรียนเลย →</a>
        </div>
      </section>

      <footer className="bg-[var(--surface)] border-t border-[var(--border)] py-8 px-6 text-center">
        <p className="text-[13px] text-[var(--text-tertiary)]">
          AI Practical Course — เนื้อหาอัพเดตสม่ำเสมอตาม AI landscape ที่เปลี่ยนแปลง
        </p>
      </footer>
    </main>
  );
}

import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500"],
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "AI Practical Course — เรียน AI ให้ใช้งานได้จริง",
  description: "หลักสูตรครบวงจรตั้งแต่พื้นฐาน AI ไปจนถึง automation จริง — เน้นทำได้ทันที ไม่ต้องรอจบคอร์ส",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth">
      <body className={`${dmSans.variable} ${dmSerifDisplay.variable} font-body`}>
        {children}
      </body>
    </html>
  );
}

import fs from 'fs';
import path from 'path';
import { marked } from 'marked';

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, 'content');

export interface Lesson {
  title: string;
  content: { title: string; details: string }[];
  demos: string[];
  tools: string[];
  takeaway: string;
  promptExample?: {
    bad: string;
    good: string;
  };
}

export interface ModuleData {
  num: number;
  title: string;
  subtitle: string;
  level: string;
  time: string;
  color: string;
  textColor: string;
  lessons: Lesson[];
}

const COLOR_MAP: Record<number, { color: string; textColor: string }> = {
  1: { color: '#dbeafe', textColor: '#1e40af' },
  2: { color: '#ede9fe', textColor: '#5b21b6' },
  3: { color: '#dcfce7', textColor: '#15803d' },
  4: { color: '#fee2e2', textColor: '#991b1b' },
  5: { color: '#fef9c3', textColor: '#854d0e' },
  6: { color: '#fce7f3', textColor: '#9d174d' },
  7: { color: '#e0e7ff', textColor: '#3730a3' },
  8: { color: '#ccfbf1', textColor: '#115e59' },
  9: { color: '#f0fdf4', textColor: '#14532d' },
  10: { color: '#f8fafc', textColor: '#334155' }
};

export async function getCourseData(): Promise<ModuleData[]> {
  const courseData: ModuleData[] = [];
  
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const dirs = fs.readdirSync(CONTENT_DIR)
    .filter(f => fs.statSync(path.join(CONTENT_DIR, f)).isDirectory() && /^\d+/.test(f))
    .sort((a, b) => parseInt(a) - parseInt(b));

  for (const dirName of dirs) {
    const dirPath = path.join(CONTENT_DIR, dirName);
    const moduleNum = parseInt(dirName.split('-')[0]);
    
    const readmePath = path.join(dirPath, 'README.md');
    if (!fs.existsSync(readmePath)) continue;
    
    const readmeContent = fs.readFileSync(readmePath, 'utf8');
    const titleMatch = readmeContent.match(/# Module \d+: (.*)/);
    const subtitleMatch = readmeContent.match(/\*\*Subtitle:\*\* (.*)/);
    const levelMatch = readmeContent.match(/\*\*Level:\*\* (.*)/);
    const timeMatch = readmeContent.match(/\*\*Duration:\*\* (.*)/);
    
    const moduleInfo: ModuleData = {
      num: moduleNum,
      title: titleMatch ? titleMatch[1].trim() : dirName,
      subtitle: subtitleMatch ? subtitleMatch[1].trim() : '',
      level: levelMatch ? levelMatch[1].trim() : 'beginner',
      time: timeMatch ? timeMatch[1].trim() : '',
      ...(COLOR_MAP[moduleNum] || { color: '#f5f4f0', textColor: '#1a1916' }),
      lessons: []
    };

    const lessonFiles = fs.readdirSync(dirPath)
      .filter(f => f.endsWith('.md') && f !== 'README.md')
      .sort();

    for (const lessonFile of lessonFiles) {
      const lessonPath = path.join(dirPath, lessonFile);
      const lessonContent = fs.readFileSync(lessonPath, 'utf8').replace(/\r\n/g, '\n');
      
      const lessonTitleMatch = lessonContent.match(/# Lesson \d+: (.*)/);
      const lessonTitle = lessonTitleMatch ? lessonTitleMatch[1].trim() : lessonFile;
      
      const lesson: Lesson = {
        title: lessonTitle,
        content: [],
        demos: [],
        tools: [],
        takeaway: ''
      };

      // Split by ## headers at the start of a line
      const sections = lessonContent.split(/^## /m).filter(s => s.trim());
      
      for (const section of sections) {
        const lines = section.split('\n');
        const header = lines[0].trim().toLowerCase();
        const body = lines.slice(1).join('\n').trim();

        if (header.includes('เนื้อหา') || header.includes('content')) {
          if (body.includes('### ')) {
            const parts = body.split(/^### /m).filter(p => p.trim());
            lesson.content = parts.map(part => {
              const pLines = part.split('\n');
              const title = pLines[0].trim();
              const pBody = pLines.slice(1).join('\n').trim();
              const details = marked.parse(pBody, { async: false });
              return {
                title: title,
                details: typeof details === 'string' ? details : ''
              };
            });
          } else {
            lesson.content = body.split('\n')
              .filter(line => line.trim().startsWith('*'))
              .map(line => ({ 
                title: line.replace(/^\*\s*/, '').trim(),
                details: '' 
              }));
          }
        } else if (header.includes('demo')) {
          lesson.demos = body.split('\n')
            .filter(line => line.trim().startsWith('*'))
            .map(line => line.replace(/^\*\s*/, '').trim());
        } else if (header.includes('เครื่องมือ') || header.includes('tools')) {
          lesson.tools = body.split('\n')
            .filter(line => line.trim().startsWith('*'))
            .map(line => line.replace(/^\*\s*/, '').trim());
        } else if (header.includes('ลองทำได้เลย') || header.includes('takeaway')) {
          const details = marked.parse(body, { async: false });
          lesson.takeaway = typeof details === 'string' ? details : body;
        } else if (header.includes('ตัวอย่าง prompt') || header.includes('prompt example')) {
          const badMatch = body.match(/\* \*\*แบบที่แย่:\*\* (.*)/);
          const goodMatch = body.match(/\* \*\*แบบที่ดี:\*\* (.*)/);
          if (badMatch || goodMatch) {
            lesson.promptExample = {
              bad: badMatch ? badMatch[1].trim() : '',
              good: goodMatch ? goodMatch[1].trim() : ''
            };
          }
        }
      }

      moduleInfo.lessons.push(lesson);
    }

    courseData.push(moduleInfo);
  }

  return courseData;
}

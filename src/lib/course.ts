import fs from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { marked } from 'marked';
import matter from 'gray-matter';
import { z } from 'zod';

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, 'content');

// Zod schemas for validation
const PromptExampleSchema = z.object({
  bad: z.string(),
  good: z.string(),
});

const ContentItemSchema = z.object({
  title: z.string(),
  details: z.string(),
});

const LessonSchema = z.object({
  title: z.string(),
  content: z.array(ContentItemSchema),
  demos: z.array(z.string()).default([]),
  tools: z.array(z.string()).default([]),
  takeaway: z.string(),
  promptExample: PromptExampleSchema.optional(),
});

export type Lesson = z.infer<typeof LessonSchema>;

const ModuleSchema = z.object({
  num: z.number(),
  title: z.string(),
  subtitle: z.string(),
  level: z.string(),
  time: z.string(),
  color: z.string(),
  textColor: z.string(),
  lessons: z.array(LessonSchema),
});

export type ModuleData = z.infer<typeof ModuleSchema>;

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
  
  if (!existsSync(CONTENT_DIR)) return [];

  try {
    const entries = await fs.readdir(CONTENT_DIR, { withFileTypes: true });
    const dirs = entries
      .filter(entry => entry.isDirectory() && /^\d+/.test(entry.name))
      .map(entry => entry.name)
      .sort((a, b) => parseInt(a) - parseInt(b));

    for (const dirName of dirs) {
      const dirPath = path.join(CONTENT_DIR, dirName);
      const moduleNum = parseInt(dirName.split('-')[0]);
      
      const readmePath = path.join(dirPath, 'README.md');
      if (!existsSync(readmePath)) continue;
      
      const readmeFile = await fs.readFile(readmePath, 'utf8');
      const { content: readmeContent, data: readmeFrontmatter } = matter(readmeFile);

      // Fallback to regex if frontmatter is missing
      const titleMatch = readmeContent.match(/# Module \d+: (.*)/);
      const subtitleMatch = readmeContent.match(/\*\*Subtitle:\*\* (.*)/);
      const levelMatch = readmeContent.match(/\*\*Level:\*\* (.*)/);
      const timeMatch = readmeContent.match(/\*\*Duration:\*\* (.*)/);
      
      const moduleInfo: Omit<ModuleData, 'lessons'> = {
        num: moduleNum,
        title: readmeFrontmatter.title || (titleMatch ? titleMatch[1].trim() : dirName),
        subtitle: readmeFrontmatter.subtitle || (subtitleMatch ? subtitleMatch[1].trim() : ''),
        level: readmeFrontmatter.level || (levelMatch ? levelMatch[1].trim() : 'beginner'),
        time: readmeFrontmatter.time || (timeMatch ? timeMatch[1].trim() : ''),
        ...(COLOR_MAP[moduleNum] || { color: '#f5f4f0', textColor: '#1a1916' }),
      };

      const files = await fs.readdir(dirPath);
      const lessonFiles = files
        .filter(f => f.endsWith('.md') && f !== 'README.md')
        .sort();

      const lessons: Lesson[] = [];
      for (const lessonFile of lessonFiles) {
        const lessonPath = path.join(dirPath, lessonFile);
        const lessonFileContent = await fs.readFile(lessonPath, 'utf8');
        const { content: lessonContent, data: lessonFrontmatter } = matter(lessonFileContent);
        
        // If lesson has frontmatter, use it. Otherwise, use the legacy parser.
        if (Object.keys(lessonFrontmatter).length > 0) {
          try {
            const parsedLesson = LessonSchema.parse({
              ...lessonFrontmatter,
              // Markdown content fields might need explicit parsing if they are strings in frontmatter
              takeaway: await marked.parse(lessonFrontmatter.takeaway || ''),
              content: await Promise.all((lessonFrontmatter.content || []).map(async (item: any) => ({
                title: item.title,
                details: await marked.parse(item.details || ''),
              }))),
            });
            lessons.push(parsedLesson);
            continue;
          } catch (e) {
            console.error(`Error parsing lesson frontmatter in ${lessonFile}:`, e);
          }
        }

        // Legacy parser logic
        const normalizedContent = lessonContent.replace(/\r\n/g, '\n');
        const lessonTitleMatch = normalizedContent.match(/# Lesson \d+: (.*)/);
        const lessonTitle = lessonTitleMatch ? lessonTitleMatch[1].trim() : lessonFile;
        
        const lesson: Lesson = {
          title: lessonTitle,
          content: [],
          demos: [],
          tools: [],
          takeaway: ''
        };

        const sections = normalizedContent.split(/^## /m).filter(s => s.trim());
        
        for (const section of sections) {
          const lines = section.split('\n');
          const header = lines[0].trim().toLowerCase();
          const body = lines.slice(1).join('\n').trim();

          if (header.includes('เนื้อหา') || header.includes('content')) {
            if (body.includes('### ')) {
              const parts = body.split(/^### /m).filter(p => p.trim());
              lesson.content = await Promise.all(parts.map(async part => {
                const pLines = part.split('\n');
                const title = pLines[0].trim();
                const pBody = pLines.slice(1).join('\n').trim();
                const details = await marked.parse(pBody);
                return {
                  title: title,
                  details: details
                };
              }));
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
            lesson.takeaway = await marked.parse(body);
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
        lessons.push(lesson);
      }

      courseData.push({
        ...moduleInfo,
        lessons
      });
    }
  } catch (err) {
    console.error('Error reading course data:', err);
    return [];
  }

  return courseData;
}

import fs from 'fs/promises';
import path from 'path';
import { marked } from 'marked';
import { CaseStudy, PromptLibraryItem } from '@/types/workflows';

const ROOT_DIR = process.cwd();

export type { CaseStudy, PromptLibraryItem };

export async function getWorkflowsData() {
  const caseStudiesPath = path.join(ROOT_DIR, 'content/05-ai-for-everyday-work-high-roi/06-real-world-case-studies.md');
  const promptLibraryPath = path.join(ROOT_DIR, 'content/03-prompting-ai-communication/04-prompt-library-cheat-sheet.md');

  const [caseStudiesContent, promptLibraryContent] = await Promise.all([
    fs.readFile(caseStudiesPath, 'utf8'),
    fs.readFile(promptLibraryPath, 'utf8')
  ]);

  const caseStudies = await parseCaseStudies(caseStudiesContent);
  const promptLibrary = await parsePromptLibrary(promptLibraryContent);

  return { caseStudies, promptLibrary };
}

async function parseCaseStudies(content: string): Promise<CaseStudy[]> {
  const studies: CaseStudy[] = [];
  // Split by Case Study headers
  const sections = content.split(/### [^\s]+ Case Study \d+:/).slice(1);
  const titles = content.match(/### [^\s]+ (Case Study \d+: .*)/g)?.map(t => t.replace(/### [^\s]+ /, '')) || [];

  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    const title = titles[i] || `Case Study ${i + 1}`;

    const problemMatch = section.match(/\*\*ปัญหาเดิม:\*\*(.*)/);
    
    // Improved matching for Before/After blocks
    const beforeBlock = section.split(/\*   \*\*Before \(ไม่ใช้ AI\):\*\*/)[1]?.split(/\*   \*\*After \(ใช้ AI\):\*\*/)[0];
    const afterBlock = section.split(/\*   \*\*After \(ใช้ AI\):\*\*/)[1]?.split(/\*   \*\*ผลลัพธ์:\*\*/)[0];
    const resultMatch = section.match(/\*   \*\*ผลลัพธ์:\*\*(.*)/);

    studies.push({
      id: `case-study-${i + 1}`,
      title,
      problem: problemMatch ? problemMatch[1].trim() : '',
      before: beforeBlock ? await marked.parse(beforeBlock.trim()) : '',
      after: afterBlock ? await marked.parse(afterBlock.trim()) : '',
      result: resultMatch ? resultMatch[1].trim() : '',
    });
  }

  return studies;
}

async function parsePromptLibrary(content: string): Promise<PromptLibraryItem[]> {
  const items: PromptLibraryItem[] = [];
  const sections = content.split('### ').slice(1);

  for (const section of sections) {
    if (!section.includes('หมวด')) continue;

    const lines = section.split('\n');
    const category = lines[0].replace(/^[📝💡✉️💻📊]\s\d\.\s/, '').trim();
    const body = lines.slice(1).join('\n').trim();

    const descMatch = body.split('\n')[0];
    const promptMatch = body.match(/\*\*Prompt:\*\* "([\s\S]*)"/);

    items.push({
      id: category.toLowerCase().replace(/\s+/g, '-'),
      category,
      description: descMatch || '',
      prompt: promptMatch ? promptMatch[1].trim() : '',
    });
  }

  return items;
}

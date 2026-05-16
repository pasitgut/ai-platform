export interface CaseStudy {
  id: string;
  title: string;
  problem: string;
  before: string;
  after: string;
  result: string;
}

export interface PromptLibraryItem {
  id: string;
  category: string;
  description: string;
  prompt: string;
}

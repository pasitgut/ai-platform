# AI Practical Course Platform

An interactive, content-driven platform designed to teach practical AI skills. This application provides a structured curriculum for mastering AI tools, prompt engineering, and real-world AI implementation.

## Value Proposition
- **Structured Learning**: Deep-dive into 10 modules covering AI mindset to advanced automation.
- **Practical Prompt Engineering**: Integrated AI-powered Prompt Generator supporting multiple industry frameworks.
- **Content-First Design**: Uses local Markdown files for easy maintenance and version control.
- **Performant & Modern**: Built with Next.js 16 (App Router), Tailwind CSS 4, and React 19.

## Features
- **Course Curriculum**: Dynamic Markdown parsing with `gray-matter` and `marked`.
- **Prompt Generator**: Intelligent interface for building complex prompts with `isomorphic-dompurify` for security and Gemini AI for autofill capabilities.
- **AI Workflows**: Library of real-world automation blueprints.
- **Security & Reliability**: Built-in Zod validation and robust data sanitization.

---

## Setup Instructions

### Prerequisites
- Node.js v20.x or higher
- npm or pnpm

### Local Development
1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd ai-platform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```text
├── content/              # Markdown curriculum source files
├── src/
│   ├── actions/          # Server Actions (e.g., Prompt generation)
│   ├── app/              # Next.js App Router (pages/routes)
│   ├── components/       # Reusable UI modules & layouts
│   ├── data/             # Configs, constants, and framework definitions
│   ├── lib/              # Utility functions, content parsing logic
│   └── types/            # TypeScript interfaces
└── public/               # Static assets
```

### Key Directories
- `content/`: The source of truth for the course. Each module is a markdown file.
- `src/actions/`: Handles API interactions with external AI services.
- `src/components/`: Modular React components grouped by functionality (e.g., `prompt-generator/`).
- `src/lib/`: Core logic for markdown conversion, data fetching, and utilities.

---

## Performance & Security
- **Performance**: Leveraging Next.js 16 features and efficient component design to ensure minimal bundle sizes.
- **Security**: Strict input validation using `Zod` and HTML sanitization via `isomorphic-dompurify` ensures the platform is safe against XSS and injection attacks.

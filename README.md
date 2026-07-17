# Mathi Sankar M R — Portfolio

Personal portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Live site
Once deployed, it will be at your Vercel URL (e.g. `mathi-sankar.vercel.app`).

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

**Option A — via GitHub (recommended):**
1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repo. Vercel auto-detects Next.js — no config needed.
4. Click **Deploy**.

**Option B — via CLI:**
```bash
npm i -g vercel
vercel
```

## Editing content

All portfolio content lives in `lib/data.ts`. Change your experience, projects, skills, or education there and everything updates.

## Adding your resume
Put your resume PDF at `public/MathiSankar_Resume.pdf`. The "Download resume" button in the hero will serve it automatically.

## Structure
```
app/
  layout.tsx       # Root layout, fonts, theme provider
  page.tsx         # Composes all sections
  globals.css      # Theme tokens + utility classes
components/
  LoadingScreen.tsx
  Nav.tsx
  Hero.tsx
  About.tsx
  Experience.tsx
  Projects.tsx
  Skills.tsx
  Education.tsx
  Contact.tsx
  Footer.tsx
  ThemeProvider.tsx
  SectionHeader.tsx
  CopyEmail.tsx
lib/
  data.ts          # All content
  rich.tsx         # Markdown-bold renderer
```

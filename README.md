# LCB Magazine Studio

A browser-based design tool for laying out and exporting a digital magazine for LinkedIn Community Bangladesh (LCB) — built with Next.js, TypeScript, and Tailwind CSS.

## Overview

LCB Magazine Studio lets an editor assemble a magazine issue (cover page + article pages) directly in the browser, then export the finished layout as a PDF — no design software required.

## Features

- **Cover page & article page templates** (`components/magazine/cover-page.tsx`, `article-page.tsx`)
- **Live preview** of the assembled magazine (`components/magazine/magazine-preview.tsx`)
- **Drag-and-drop editing** using `@dnd-kit` for reordering content
- **Content editor panel** for editing page text/data (`components/editor/editor-panel.tsx`)
- **PDF export** via `@react-pdf/renderer` / `jspdf` (`lib/export.ts`)
- **Layout engine** for positioning content on the page (`lib/layout-engine.ts`)
- **State management** with Zustand (`store/magazine-store.ts`)

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS 4
- Zustand for state management
- `@dnd-kit` for drag-and-drop
- `@react-pdf/renderer`, `jspdf`, `html-to-image` for PDF export
- Framer Motion for animation

## Project Structure

```
src/
├── app/                  # Next.js app router entry (layout, page, globals.css)
├── components/
│   ├── editor/           # Editor panel UI
│   ├── magazine/         # Cover page, article page, preview components
│   └── ui/               # Shared UI primitives (button, field)
├── lib/
│   ├── export.ts         # PDF export logic
│   ├── layout-engine.ts  # Page layout calculations
│   ├── sample-data.ts    # Sample magazine content for development
│   └── templates.ts      # Page templates
└── store/
    └── magazine-store.ts # Zustand store for magazine state
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run production build
npm run lint    # lint
npm run typecheck  # TypeScript check
```

## Known Limitations

- Sample content (`lib/sample-data.ts`) is used for local development; a real content source is not wired in.
- No automated tests included.

## Author

Tanvir Hasan — Campus Lead, LinkedIn Community Bangladesh (LCB)

# Active Context: Next.js Starter Template

## Current State

**Template Status**: ✅ Ready for development

The template is a clean Next.js 16 starter with TypeScript and Tailwind CSS 4. It's ready for AI-assisted expansion to build any type of application.

## Recently Completed

- [x] Base Next.js 16 setup with App Router
- [x] TypeScript configuration with strict mode
- [x] Tailwind CSS 4 integration
- [x] ESLint configuration
- [x] Memory bank documentation
- [x] Recipe system for common features
- [x] Instagram-like social media app (InstaClone)
  - Home feed with stories, like/bookmark/share actions
  - Explore page with image grid and hover overlays
  - Profile page with follow button, highlights, post grid, tabs
  - Responsive sidebar (desktop) + bottom nav (mobile)

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Home feed page | ✅ Ready |
| `src/app/explore/page.tsx` | Explore grid page | ✅ Ready |
| `src/app/profile/page.tsx` | Profile page | ✅ Ready |
| `src/app/layout.tsx` | Root layout | ✅ Ready |
| `src/app/globals.css` | Global styles | ✅ Ready |
| `src/components/layout/Sidebar.tsx` | Desktop sidebar + mobile bottom nav | ✅ Ready |
| `src/components/ui/Stories.tsx` | Stories row | ✅ Ready |
| `src/components/ui/PostCard.tsx` | Post card with like/comment/share | ✅ Ready |
| `.kilocode/` | AI context & recipes | ✅ Ready |

## Current Focus

Instagram-like app built. The app features:
- Dark theme (Instagram-style)
- Stories row with gradient rings
- Post feed with like/bookmark interactions
- Explore page with photo grid
- Profile page with stats, highlights, tabs

## Quick Start Guide

### To add a new page:

Create a file at `src/app/[route]/page.tsx`:
```tsx
export default function NewPage() {
  return <div>New page content</div>;
}
```

### To add components:

Create `src/components/` directory and add components:
```tsx
// src/components/ui/Button.tsx
export function Button({ children }: { children: React.ReactNode }) {
  return <button className="px-4 py-2 bg-blue-600 text-white rounded">{children}</button>;
}
```

### To add a database:

Follow `.kilocode/recipes/add-database.md`

### To add API routes:

Create `src/app/api/[route]/route.ts`:
```tsx
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}
```

## Available Recipes

| Recipe | File | Use Case |
|--------|------|----------|
| Add Database | `.kilocode/recipes/add-database.md` | Data persistence with Drizzle + SQLite |

## Pending Improvements

- [ ] Add more recipes (auth, email, etc.)
- [ ] Add example components
- [ ] Add testing setup recipe

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2026-04-16 | Built Instagram-like app (InstaClone) with feed, stories, explore, profile pages |

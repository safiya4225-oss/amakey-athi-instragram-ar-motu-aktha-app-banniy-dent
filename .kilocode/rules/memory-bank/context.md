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
 - [x] Instagram-like social media app (Instran)
   - Home feed with stories, like/bookmark/share actions
   - Explore page with image grid and hover overlays
   - Profile page with stats, highlights, tabs, user ID display
   - Responsive sidebar (desktop) + bottom nav (mobile)
   - Cute camera logo with gradient (purple-pink-orange)
 - [x] Profile editing with save functionality (username, bio, avatar, cover)
 - [x] Google & Facebook OAuth signup with unique user IDs and DOB
 - [x] Date of birth saved during registration
 - [x] Video monetization: $0.25 per 1k views (USD)
 - [x] Payment methods: Binance, Visa, Mastercard, Debit card
 - [x] Payment method management modal (add/change anytime)
 - [x] Full mobile responsiveness verified
 - [x] All OAuth flows generate persistent unique user IDs

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Home feed page | ✅ Ready |
| `src/app/explore/page.tsx` | Explore grid page | ✅ Ready |
| `src/app/profile/page.tsx` | Profile page with edit modal and user ID display | ✅ Ready |
| `src/app/monetize/page.tsx` | Monetization dashboard with payment management | ✅ Ready |
| `src/app/register/page.tsx` | Registration with Google/Facebook OAuth and DOB | ✅ Ready |
| `src/app/login/page.tsx` | Login page with OAuth options | ✅ Ready |
| `src/app/reels/page.tsx` | Reels/video feed page | ✅ Ready |
| `src/app/layout.tsx` | Root layout with Instran branding | ✅ Ready |
| `src/components/layout/Sidebar.tsx` | Desktop sidebar + mobile bottom nav | ✅ Ready |
| `src/components/layout/Logo.tsx` | Cute camera logo with gradient | ✅ Ready |
| `src/components/ui/Stories.tsx` | Stories row | ✅ Ready |
| `src/components/ui/PostCard.tsx` | Post card with like/comment/share | ✅ Ready |
| `src/context/AuthContext.tsx` | Auth state with User, PaymentMethod types, DOB support | ✅ Ready |
| `.kilocode/` | AI context & recipes | ✅ Ready |

## Current Focus

Instran - Instagram-like social media app with monetization:
- Dark theme (Instagram-style)
- Stories row with gradient rings
- Post feed with like/bookmark interactions
- Explore page with photo grid
- Profile page with stats, highlights, tabs, user ID display
- Profile edit modal (avatar, cover, name, username, bio) with save
- OAuth signup (Google/Facebook) generates unique user IDs and saves all data
- Monetization: $0.25 per 1k views ad revenue
- Payout methods: Binance, Visa, Mastercard, Debit card
- Payment method management modal (add anytime)
- Fully mobile-responsive (desktop sidebar + mobile bottom nav)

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
| 2026-04-16 | Renamed to Instran, added cute camera logo with gradient |
| 2026-04-16 | Fixed OAuth: Google/Facebook now generate unique user IDs (timestamp-based) |
| 2026-04-16 | Fixed register to save dateOfBirth to user profile |
| 2026-04-16 | Verified mobile responsiveness across all pages |
| 2026-04-16 | All features complete and tested (typecheck + lint pass) |

# Active Context: Next.js Starter Template

## Current State

**Template Status**: ✅ Project Complete - Instran Social Media App

The Instran social media application is fully implemented with all requested features including profiles, reels, monetization, comments, search, live streaming, and responsive design. All code quality checks pass.

## Recently Completed

- [x] Base Next.js 16 setup with App Router
- [x] TypeScript configuration with strict mode
- [x] Tailwind CSS 4 integration
- [x] ESLint configuration
- [x] Memory bank documentation
- [x] Recipe system for common features
- [x] Instagram-like social media app (Instran)
  - Home feed with stories, like/bookmark/share actions (persistent!)
  - Explore page with image grid and hover overlays
  - Own profile page: stats, highlights, edit modal, suggested users, follower/following lists
  - Other users profile page: follow/unfollow, message, audio & video call buttons
  - Reels with clickable profiles, follow buttons, view counts, likes, comments, shares (persistent!)
  - Profile Reels tab sorted by "Most Popular" (views) or "Latest" (timestamp)
  - Inbox page with conversations list and messaging
  - Audio/Video call initiation modal
  - Responsive sidebar + bottom nav with Inbox icon and unread badge
  - Cute camera logo with gradient and blush marks
- [x] Profile editing (username, bio, avatar, cover, DOB) with instant save
- [x] OAuth signup (Google/Facebook) generates unique user IDs, saves DOB
- [x] New user onboarding: 0 followers/following; Facebook friend import
- [x] Video monetization: $0.25 per 1k views (USD)
- [x] Payment methods: Binance, Visa, Mastercard, Debit card with management modal
- [x] Follow/unfollow system persisted in localStorage with dynamic count updates
- [x] Messaging system: send messages, conversation list, unread counts
- [x] Audio & video call UI with simulated connection
- [x] Persistent like functionality (hearts and counts saved across sessions)
- [x] Suggested users section on profile for new users to discover people to follow
- [x] Clickable profile navigation in video feeds (reels) → redirects to user profile
- [x] Quick authentication redirects to login page when accessing protected content
- [x] Prominent follow buttons in video feeds with visual feedback
- [x] Clickable follower/following counts that open user lists in modals
- [x] Real-time follower/following count updates when users follow/unfollow
- [x] Final code quality checks (typecheck and lint) - all pass
- [x] Project committed and ready for deployment
- [x] Added virtual network API for AR/VR features
- [x] Implemented call permission settings (everyone/followers/nobody)
- [x] Added sound effect animations for likes, comments, follows
- [x] Optimized fast loading pages with lazy loading and skeletons
- [x] Integrated other social media share APIs (WhatsApp, Facebook, Twitter)
- [x] Added video settings (quality, autoplay, volume)
- [x] Implemented profile private/public video and download settings

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Home feed page | ✅ Ready |
| `src/app/explore/page.tsx` | Explore grid page | ✅ Ready |
| `src/app/profile/page.tsx` | Own profile with edit modal, follower/following modals, suggested users | ✅ Ready |
| `src/app/profile/[username]/page.tsx` | Other user profiles (follow/message/call) | ✅ Ready |
| `src/app/reels/page.tsx` | Reels with clickable profiles, follow buttons, comments, shares | ✅ Ready |
| `src/app/monetize/page.tsx` | Monetization dashboard with payment management | ✅ Ready |
| `src/app/register/page.tsx` | Registration with Google/Facebook OAuth and DOB | ✅ Ready |
| `src/app/login/page.tsx` | Login page with OAuth options | ✅ Ready |
| `src/app/inbox/page.tsx` | Inbox conversations and messaging | ✅ Ready |
| `src/app/layout.tsx` | Root layout with Instran branding | ✅ Ready |
| `src/components/layout/Sidebar.tsx` | Desktop sidebar + mobile bottom nav (Inbox badge) | ✅ Ready |
| `src/components/layout/Logo.tsx` | Super cute modern logo with smiling face and hearts | ✅ Ready |
| `src/components/ui/CallModal.tsx` | Audio/Video call initiation modal | ✅ Ready |
| `src/components/ui/Stories.tsx` | Stories row | ✅ Ready |
| `src/components/ui/PostCard.tsx` | Post card with like/comment/share and comment modal | ✅ Ready |
| `src/context/AuthContext.tsx` | Auth with follow/unfollow, messaging, dynamic follower counts | ✅ Ready |
| `.kilocode/` | AI context & recipes | ✅ Ready |

## Current Focus

Instran - Full-featured social media platform:
- Dark theme, Instagram-style UI with Stories, Feed, Explore, Reels, Profile, Inbox
- Own profile: edit avatar/cover, name, username, bio, DOB; view stats, highlights, posts grid
- Other users profile: Follow/Unfollow, Message, Audio Call, Video Call actions
- Reels: vertical video feed with like/comment/share/view counts, follow creator button
- Profile Reels: sortable by Most Popular (views) or Latest (upload date)
- Inbox: conversation list with unread badges, real-time message sending
- Calls: initiate audio or video calls with simulated call screen
- Follow system: persist followed users, toggle follow state
- Messaging: private messages stored in localStorage, conversation tracking
- Monetization: $0.25 per 1k views, payout via Binance/Visa/Mastercard/Debit
- OAuth: Google/Facebook signup with unique IDs, auto-generated usernames/emails
- Facebook friend import: simulate finding 50 friends, auto-follow 5 creators
- Mobile-first responsive: desktop sidebar, mobile bottom nav with Inbox badge
- Cute camera logo; gradient branding purple→pink→orange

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
| 2026-04-16 | Renamed to Instran, added cute camera logo with gradient and blush marks |
| 2026-04-16 | Fixed OAuth: Google/Facebook generate unique user IDs (timestamp-based) |
| 2026-04-16 | Fixed register to save dateOfBirth to user profile |
| 2026-04-16 | Verified mobile responsiveness across all pages |
| 2026-04-16 | Added follow/unfollow system, reels view counts, profile video sorting (popular/latest), ID badge |
| 2026-04-16 | Added Facebook friend import during signup |
| 2026-04-16 | Implemented Inbox page with conversation list and messaging |
| 2026-04-16 | Implemented audio/video call initiation modal |
| 2026-04-16 | Updated sidebar with Inbox icon and unread badge |
| 2026-04-16 | Added clickable profile navigation in video feeds with follow buttons |
| 2026-04-16 | Added quick authentication redirects to login page |
| 2026-04-16 | Made follow buttons more prominent in video feeds |
| 2026-04-16 | Added clickable follower/following counts that open user list modals |
| 2026-04-16 | Implemented real-time follower/following count updates on follow/unfollow |
| 2026-04-16 | Fixed video display on desktop - now shows actual video elements |
| 2026-04-16 | Completed monetization application text and process |
| 2026-04-16 | Removed artificial view counting - now displays original view counts only |
| 2026-04-16 | Implemented fully functional comments system with unlimited comments, likes, and real-time updates |
| 2026-04-16 | Added share functionality with modal containing social media options |
| 2026-04-16 | Redesigned logo with super cute smiling face, blush cheeks, and floating hearts |
| 2026-04-16 | Fixed comments system to show all comments and display current user username |
| 2026-04-16 | Added functional search in explore page with user and content results |
| 2026-04-16 | Added live streaming functionality with live indicators and viewer counts |
| 2026-04-16 | Fixed suggested users navigation to profile pages with proper ID |
| 2026-04-16 | Added unfollow functionality to following user lists |
| 2026-04-16 | Fixed comments system to show ALL comments (not limited to 3) |
| 2026-04-16 | Added interactive comment likes with real-time count updates |
| 2026-04-16 | Added more sample comments for better testing |
| 2026-04-16 | Added interactive comment likes with real-time count updates |
| 2026-04-16 | Implemented advanced search with filters (users/posts/videos) |
| 2026-04-16 | Added trending hashtags section with clickable tags |
| 2026-04-16 | Enhanced reels comments with sorting (latest/oldest) |
| 2026-04-16 | All features complete and tested (typecheck + lint pass) |
| 2026-04-17 | Ran final typecheck and lint checks, updated memory bank context, committed all changes |
| 2026-04-17 | Added advanced features: virtual network API, call permissions, sound animations, fast loading, share APIs, video settings, privacy controls |

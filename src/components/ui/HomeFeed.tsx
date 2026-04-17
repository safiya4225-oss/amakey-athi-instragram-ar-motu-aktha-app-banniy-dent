"use client";

import { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import Stories from "./Stories";
import AdCard from "./AdCard";
import Link from "next/link";

// Lazy load PostCard for better performance
const PostCard = dynamic(() => import("./PostCard"), {
  loading: () => <LoadingPostCard />,
});

// Loading skeleton for PostCard
function LoadingPostCard() {
  return (
    <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden animate-pulse">
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-neutral-800 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-neutral-800 rounded w-24 mb-1"></div>
            <div className="h-3 bg-neutral-800 rounded w-16"></div>
          </div>
        </div>
        <div className="w-full aspect-square bg-neutral-800 rounded-sm mb-3"></div>
        <div className="space-y-2">
          <div className="h-4 bg-neutral-800 rounded w-full"></div>
          <div className="h-4 bg-neutral-800 rounded w-3/4"></div>
        </div>
      </div>
    </div>
  );
}

const forYouPosts = [
  { id: 1, username: "alice_92", avatar: "A", image: "from-rose-400 via-fuchsia-500 to-indigo-500", caption: "Golden hour vibes 🌅 Nothing beats this view after a long hike!", likes: 1243, comments: 47, timeAgo: "2 hours ago", gradient: "from-rose-400 to-pink-600" },
  { id: 2, username: "bob_dev", avatar: "B", image: "from-cyan-400 via-blue-500 to-purple-600", caption: "Just shipped a new feature 🚀 The grind never stops. #coding #webdev", likes: 892, comments: 31, timeAgo: "5 hours ago", gradient: "from-blue-400 to-cyan-500" },
  { id: 3, username: "carol_art", avatar: "C", image: "from-amber-400 via-orange-500 to-red-500", caption: "New painting finished! 🎨 Spent 3 days on this one. What do you think?", likes: 3478, comments: 156, timeAgo: "8 hours ago", gradient: "from-orange-400 to-amber-500" },
  { id: 4, username: "dave_photo", avatar: "D", image: "from-green-400 via-teal-500 to-cyan-600", caption: "Morning fog over the mountains. 📸 #landscape #photography #nature", likes: 5621, comments: 203, timeAgo: "1 day ago", gradient: "from-green-400 to-teal-500" },
];

const followingPosts = [
  { id: 5, username: "eva_travel", avatar: "E", image: "from-violet-400 via-purple-500 to-pink-500", caption: "Bali is calling! 🌴 Who wants to come? #bali #travel #wanderlust", likes: 2100, comments: 89, timeAgo: "1 hour ago", gradient: "from-violet-400 to-purple-600" },
  { id: 6, username: "frank_food", avatar: "F", image: "from-yellow-400 via-orange-400 to-red-400", caption: "Homemade biryani tonight 🍛 Turned out PERFECT! #food #cooking #biryani", likes: 987, comments: 62, timeAgo: "3 hours ago", gradient: "from-yellow-400 to-orange-500" },
  { id: 7, username: "grace_style", avatar: "G", image: "from-pink-400 via-rose-400 to-fuchsia-500", caption: "OOTD: keeping it minimal and clean ✨ #fashion #style #ootd", likes: 4320, comments: 178, timeAgo: "6 hours ago", gradient: "from-pink-400 to-rose-600" },
];

const ads = [
  { brand: "ShopiNow", tagline: "Shop the latest trends up to 60% off!", cta: "Shop Now", gradient: "from-blue-600 to-cyan-500" },
  { brand: "FoodExpress", tagline: "Order food in 20 mins. First order free!", cta: "Order Now", gradient: "from-orange-500 to-red-500" },
];

export default function HomeFeed() {
  const [feedTab, setFeedTab] = useState<"foryou" | "following">("foryou");
  const posts = feedTab === "foryou" ? forYouPosts : followingPosts;

  // Interleave ads: insert an ad after every 2 posts
  type FeedItem =
    | { type: "post"; data: typeof forYouPosts[number] }
    | { type: "ad"; data: typeof ads[number]; key: string };

  const feedItems: FeedItem[] = [];
  posts.forEach((post, i) => {
    feedItems.push({ type: "post", data: post });
    if ((i + 1) % 2 === 0 && ads[(i + 1) / 2 - 1]) {
      const ad = ads[Math.floor(i / 2) % ads.length];
      feedItems.push({ type: "ad", data: ad, key: `ad-${i}` });
    }
  });

  return (
    <>
      {/* Mobile Header */}
      <div className="flex items-center justify-between md:hidden mb-4">
        <span className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
          Instran
        </span>
        <div className="flex gap-3">
          <Link href="/login">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </Link>
          <button>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Feed toggle */}
      <div className="flex gap-1 bg-neutral-900 rounded-xl p-1 mb-5">
        <button
          onClick={() => setFeedTab("foryou")}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${feedTab === "foryou" ? "bg-white text-black" : "text-neutral-400 hover:text-white"}`}
        >
          For You
        </button>
        <button
          onClick={() => setFeedTab("following")}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${feedTab === "following" ? "bg-white text-black" : "text-neutral-400 hover:text-white"}`}
        >
          Following
        </button>
      </div>

      {/* Stories */}
      <div className="mb-5 border-b border-neutral-800 pb-4">
        <Stories />
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-2">
        {feedItems.map((item) =>
          item.type === "post" ? (
            <Suspense key={item.data.id} fallback={<LoadingPostCard />}>
              <PostCard post={item.data} />
            </Suspense>
          ) : (
            <AdCard
              key={item.key}
              brand={item.data.brand}
              tagline={item.data.tagline}
              cta={item.data.cta}
              gradient={item.data.gradient}
            />
          )
        )}
      </div>
    </>
  );
}

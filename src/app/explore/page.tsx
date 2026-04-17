"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";

const exploreItems = [
  { id: 1, gradient: "from-rose-400 via-fuchsia-500 to-indigo-500", isVideo: false, likes: "12.4K" },
  { id: 2, gradient: "from-cyan-400 via-blue-500 to-purple-600", isVideo: true, likes: "8.9K" },
  { id: 3, gradient: "from-amber-400 via-orange-500 to-red-500", isVideo: false, likes: "34.7K" },
  { id: 4, gradient: "from-green-400 via-teal-500 to-cyan-600", isVideo: false, likes: "5.6K" },
  { id: 5, gradient: "from-violet-400 via-purple-500 to-pink-500", isVideo: true, likes: "21.3K" },
  { id: 6, gradient: "from-yellow-400 via-orange-400 to-red-400", isVideo: false, likes: "9.1K" },
  { id: 7, gradient: "from-indigo-400 via-blue-500 to-cyan-400", isVideo: false, likes: "15.8K" },
  { id: 8, gradient: "from-pink-400 via-rose-500 to-red-500", isVideo: true, likes: "42.6K" },
  { id: 9, gradient: "from-teal-400 via-green-500 to-emerald-400", isVideo: false, likes: "7.2K" },
  { id: 10, gradient: "from-orange-400 via-amber-400 to-yellow-300", isVideo: false, likes: "3.4K" },
  { id: 11, gradient: "from-purple-500 via-pink-500 to-orange-400", isVideo: true, likes: "18.9K" },
  { id: 12, gradient: "from-blue-400 via-indigo-500 to-violet-500", isVideo: false, likes: "11.7K" },
];

export default function ExplorePage() {
  const { MOCK_USERS } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [searchFilter, setSearchFilter] = useState<"all" | "users" | "posts" | "videos">("all");

  // Filter users based on search query
  const filteredUsers = MOCK_USERS.filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter explore items based on search (show all if no search)
  const filteredItems = searchQuery ? exploreItems.filter(item =>
    item.likes.includes(searchQuery) || item.isVideo.toString().includes(searchQuery)
  ) : exploreItems;

  // Trending hashtags data
  const trendingHashtags = [
    { tag: "#photography", posts: "2.1M", trending: true },
    { tag: "#art", posts: "1.8M", trending: true },
    { tag: "#nature", posts: "3.2M", trending: false },
    { tag: "#travel", posts: "4.5M", trending: true },
    { tag: "#food", posts: "2.9M", trending: false },
    { tag: "#music", posts: "1.7M", trending: true },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      <main className="md:ml-64 px-4 pt-4 pb-20 md:pb-4">
        <div className="max-w-[935px] mx-auto">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search users or content..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowResults(e.target.value.length > 0);
                }}
                onFocus={() => searchQuery && setShowResults(true)}
                className="w-full bg-neutral-800 text-white placeholder-neutral-500 rounded-lg px-10 py-2.5 text-sm outline-none focus:ring-1 focus:ring-neutral-600"
              />

              {/* Search Results */}
              {showResults && (
                <div className="absolute top-full mt-2 w-full bg-neutral-900 border border-neutral-700 rounded-lg max-h-64 overflow-y-auto z-10">
                  {/* Search Filters */}
                  <div className="px-4 py-2 border-b border-neutral-700">
                    <div className="flex gap-2">
                      {["all", "users", "posts", "videos"].map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setSearchFilter(filter as typeof searchFilter)}
                          className={`px-3 py-1 text-xs rounded-full capitalize ${
                            searchFilter === filter ? "bg-white text-black" : "bg-neutral-800 text-white hover:bg-neutral-700"
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Users */}
                  {(searchFilter === "all" || searchFilter === "users") && filteredUsers.length > 0 && (
                    <div>
                      <div className="px-4 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider border-b border-neutral-700">
                        Users
                      </div>
                      {filteredUsers.slice(0, 5).map((user) => (
                        <button
                          key={user.id}
                          onClick={() => window.location.href = `/profile/${user.username}`}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-800 transition-colors"
                        >
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-sm">
                            {user.displayName[0].toUpperCase()}
                          </div>
                          <div className="text-left">
                            <p className="font-semibold text-sm">{user.displayName}</p>
                            <p className="text-xs text-neutral-500">@{user.username} • {user.followers.toLocaleString()} followers</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Posts/Videos */}
                  {(searchFilter === "all" || searchFilter === "posts" || searchFilter === "videos") && filteredItems.length > 0 && searchQuery && (
                    <div>
                      <div className="px-4 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider border-b border-neutral-700">
                        {searchFilter === "videos" ? "Videos" : "Posts & Videos"}
                      </div>
                      <div className="px-4 py-2 text-sm text-neutral-400">
                        Found {filteredItems.length} items matching &quot;{searchQuery}&quot;
                      </div>
                    </div>
                  )}

                  {(filteredUsers.length === 0 && filteredItems.length === 0) && (
                    <div className="px-4 py-4 text-center text-neutral-400">
                      No results found for &quot;{searchQuery}&quot;
                    </div>
                  )}
                </div>
              )}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
          </div>

          {/* Trending Hashtags */}
          {!searchQuery && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-4">Trending</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {trendingHashtags.map((hashtag, index) => (
                  <button
                    key={hashtag.tag}
                    onClick={() => setSearchQuery(hashtag.tag)}
                    className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 hover:bg-neutral-800 transition-colors text-left"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold">{hashtag.tag}</span>
                      {hashtag.trending && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-red-400">Trending</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-neutral-400">{hashtag.posts} posts</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Grid */}
          <div className="grid grid-cols-3 gap-0.5">
            {filteredItems.map((item, index) => {
              // Make every 7th and 8th item in the pattern larger (span 2)
              const isLarge = index % 7 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative group cursor-pointer overflow-hidden ${
                    isLarge ? "col-span-1 row-span-2" : ""
                  }`}
                  style={{ aspectRatio: isLarge ? "1/2" : "1/1" }}
                >
                  <div
                    className={`w-full h-full bg-gradient-to-br ${item.gradient} min-h-[120px]`}
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <div className="flex items-center gap-1 text-white font-semibold text-sm">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5"
                      >
                        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                      </svg>
                      {item.likes}
                    </div>
                    {item.isVideo && (
                      <div className="flex items-center gap-1 text-white font-semibold text-sm">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5"
                        >
                          <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  {/* Video indicator */}
                  {item.isVideo && (
                    <div className="absolute top-2 right-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="white"
                        className="w-5 h-5 drop-shadow"
                      >
                        <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";

const tabs = ["Posts", "Reels", "Tagged"];

const profilePosts = [
  { id: 1, gradient: "from-rose-400 via-fuchsia-500 to-indigo-500" },
  { id: 2, gradient: "from-cyan-400 via-blue-500 to-purple-600" },
  { id: 3, gradient: "from-amber-400 via-orange-500 to-red-500" },
  { id: 4, gradient: "from-green-400 via-teal-500 to-cyan-600" },
  { id: 5, gradient: "from-violet-400 via-purple-500 to-pink-500" },
  { id: 6, gradient: "from-yellow-400 via-orange-400 to-red-400" },
  { id: 7, gradient: "from-indigo-400 via-blue-500 to-cyan-400" },
  { id: 8, gradient: "from-pink-400 via-rose-500 to-red-500" },
  { id: 9, gradient: "from-teal-400 via-green-500 to-emerald-400" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Posts");
  const [following, setFollowing] = useState(false);

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      <main className="md:ml-64 px-4 pt-4 pb-20 md:pb-4">
        <div className="max-w-[935px] mx-auto">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-16 mb-8">
            {/* Avatar */}
            <div className="flex justify-center md:justify-start">
              <div className="p-[3px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
                <div className="bg-black p-[3px] rounded-full">
                  <div className="w-20 h-20 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl md:text-5xl font-bold">
                    U
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              {/* Username + Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <h1 className="text-xl font-light">username</h1>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFollowing((f) => !f)}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors ${
                      following
                        ? "bg-neutral-800 text-white hover:bg-neutral-700"
                        : "bg-blue-500 text-white hover:bg-blue-600"
                    }`}
                  >
                    {following ? "Following" : "Follow"}
                  </button>
                  <button className="px-4 py-1.5 text-sm font-semibold rounded-lg bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                    Message
                  </button>
                  <button className="px-3 py-1.5 text-sm font-semibold rounded-lg bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-6 mb-4">
                <div className="text-center sm:text-left">
                  <span className="font-semibold">9</span>{" "}
                  <span className="text-neutral-400 text-sm">posts</span>
                </div>
                <div className="text-center sm:text-left">
                  <span className="font-semibold">1,234</span>{" "}
                  <span className="text-neutral-400 text-sm">followers</span>
                </div>
                <div className="text-center sm:text-left">
                  <span className="font-semibold">567</span>{" "}
                  <span className="text-neutral-400 text-sm">following</span>
                </div>
              </div>

              {/* Bio */}
              <div>
                <p className="font-semibold text-sm">Display Name</p>
                <p className="text-sm text-neutral-300 mt-1">
                  Living the best life 🌟
                  <br />
                  Photography | Travel | Food
                  <br />
                  📍 Mumbai, India
                </p>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="flex gap-4 overflow-x-auto pb-2 mb-6 border-b border-neutral-800 scrollbar-hide">
            {["Travel", "Food", "Art", "Selfies", "Moments"].map((label) => (
              <div key={label} className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer">
                <div className="w-16 h-16 rounded-full border-2 border-neutral-700 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-neutral-700 to-neutral-600" />
                </div>
                <span className="text-xs text-neutral-400">{label}</span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-neutral-700 flex items-center justify-center">
                <span className="text-2xl text-neutral-600">+</span>
              </div>
              <span className="text-xs text-neutral-400">New</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-neutral-800 mb-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === tab
                    ? "border-t border-white text-white"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 gap-0.5">
            {profilePosts.map((post) => (
              <div
                key={post.id}
                className="relative group cursor-pointer overflow-hidden"
                style={{ aspectRatio: "1/1" }}
              >
                <div
                  className={`w-full h-full bg-gradient-to-br ${post.gradient} min-h-[100px]`}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="flex items-center gap-1 text-white font-semibold text-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-5 h-5"
                    >
                      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";

const earnCards = [
  {
    icon: "💰",
    title: "Ad Revenue",
    desc: "Earn money from ads shown on your videos and reels.",
    earning: "₹0.50 – ₹5 per 1000 views",
    enabled: false,
    requirement: "10,000 followers + 600K min views/month",
  },
  {
    icon: "⭐",
    title: "Creator Badges",
    desc: "Fans can send you badges during live videos.",
    earning: "₹1 – ₹500 per badge",
    enabled: true,
    requirement: "1,000 followers",
  },
  {
    icon: "🛍️",
    title: "Branded Content",
    desc: "Get paid by brands to feature their products.",
    earning: "Negotiated per deal",
    enabled: false,
    requirement: "5,000 followers",
  },
  {
    icon: "🔔",
    title: "Subscriptions",
    desc: "Offer exclusive content to paid subscribers.",
    earning: "₹99 – ₹999/month per subscriber",
    enabled: false,
    requirement: "10,000 followers",
  },
];

const stats = [
  { label: "Total Earnings", value: "₹2,450", change: "+12%", positive: true },
  { label: "This Month", value: "₹680", change: "+5%", positive: true },
  { label: "Views", value: "124K", change: "+32%", positive: true },
  { label: "Estimated Next Payout", value: "₹340", change: "Apr 30", positive: true },
];

export default function MonetizePage() {
  const { user, updateProfile } = useAuth();
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    setApplying(true);
    await new Promise((r) => setTimeout(r, 1500));
    setApplying(false);
    setApplied(true);
    if (user) updateProfile({ isMonetized: true });
  };

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      <main className="md:ml-64 px-4 pt-6 pb-20 md:pb-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-1">Monetization</h1>
            <p className="text-neutral-400 text-sm">Turn your content into income</p>
          </div>

          {/* Monetization status */}
          {!user?.isMonetized && !applied ? (
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/30 border border-purple-500/30 rounded-2xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="text-4xl">🚀</div>
                <div className="flex-1">
                  <h2 className="font-bold text-lg mb-1">Apply for Monetization</h2>
                  <p className="text-neutral-300 text-sm mb-4">
                    You need at least <strong>1,000 followers</strong> and <strong>10,000 post views</strong> in the last 60 days to apply.
                  </p>
                  <div className="flex flex-col gap-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-400">Followers</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-1.5 rounded-full bg-neutral-700 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: "88%" }} />
                        </div>
                        <span className="text-sm font-semibold text-white">1,234 / 1,000 ✓</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-400">Views (60d)</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-1.5 rounded-full bg-neutral-700 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: "100%" }} />
                        </div>
                        <span className="text-sm font-semibold text-white">124K / 10K ✓</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleApply}
                    disabled={applying}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center gap-2"
                  >
                    {applying ? (
                      <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Applying...</>
                    ) : "Apply Now"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-green-900/30 to-teal-900/30 border border-green-500/30 rounded-2xl p-5 mb-8 flex items-center gap-4">
              <div className="text-4xl">✅</div>
              <div>
                <h2 className="font-bold text-green-400">Monetization Active</h2>
                <p className="text-sm text-neutral-400">Your account is approved for monetization features.</p>
              </div>
            </div>
          )}

          {/* Earnings stats */}
          {(user?.isMonetized || applied) && (
            <div className="grid grid-cols-2 gap-3 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4">
                  <p className="text-xs text-neutral-500 mb-1">{s.label}</p>
                  <p className="text-xl font-bold">{s.value}</p>
                  <p className={`text-xs mt-1 ${s.positive ? "text-green-400" : "text-red-400"}`}>{s.change}</p>
                </div>
              ))}
            </div>
          )}

          {/* Earn features */}
          <h2 className="font-bold text-base mb-4">Ways to Earn</h2>
          <div className="flex flex-col gap-3">
            {earnCards.map((card) => (
              <div key={card.title} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 flex gap-4 items-start">
                <div className="text-3xl flex-shrink-0">{card.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold">{card.title}</h3>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${card.enabled ? "bg-green-500/20 text-green-400" : "bg-neutral-800 text-neutral-500"}`}>
                      {card.enabled ? "Active" : "Locked"}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-400 mb-2">{card.desc}</p>
                  <p className="text-xs text-green-400 font-semibold">{card.earning}</p>
                  {!card.enabled && (
                    <p className="text-xs text-neutral-600 mt-1">Requires: {card.requirement}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Payout Section */}
          <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
            <h2 className="font-bold mb-4 flex items-center gap-2">
              <span>💳</span> Payout Settings
            </h2>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">Bank Account</span>
                <button className="text-blue-400 text-sm font-semibold hover:text-blue-300">Link account</button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">UPI ID</span>
                <button className="text-blue-400 text-sm font-semibold hover:text-blue-300">Add UPI</button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">Payout schedule</span>
                <span className="text-sm text-neutral-400">Monthly (last business day)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">Tax info</span>
                <button className="text-blue-400 text-sm font-semibold hover:text-blue-300">Submit PAN</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";

type PaymentType = "binance" | "visa" | "mastercard" | "debit_card";

interface PaymentMethod {
  id: string;
  type: PaymentType;
  label: string;
  last4?: string;
  isDefault: boolean;
}

function PaymentMethodModal({ onClose, onSave }: { onClose: () => void; onSave: (method: Omit<PaymentMethod, "id" | "isDefault">) => void }) {
  const [type, setType] = useState<PaymentType>("visa");
  const [label, setLabel] = useState("");
  const [last4, setLast4] = useState("");

  const handleSave = () => {
    if (!label) return;
    onSave({ type, label, last4: last4 || undefined });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
          <button onClick={onClose} className="text-neutral-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="font-semibold">Add Payout Method</h2>
          <button onClick={handleSave} className="text-blue-400 font-semibold text-sm hover:text-blue-300">Add</button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div>
            <label className="text-xs text-neutral-400 mb-2 block">Card/Account Type</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "visa", label: "Visa", icon: "💳" },
                { value: "mastercard", label: "Mastercard", icon: "💳" },
                { value: "debit_card", label: "Debit Card", icon: "💳" },
                { value: "binance", label: "Binance", icon: "🔵" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setType(opt.value as PaymentType)}
                  className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${type === opt.value ? "border-blue-500 bg-blue-500/10" : "border-neutral-700 bg-neutral-900 hover:border-neutral-600"}`}
                >
                  <span>{opt.icon}</span>
                  <span className="text-sm">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-neutral-400 mb-2 block">Card/Account Label</label>
            <input
              type="text"
              placeholder={type === "binance" ? "Binance Account ID / Email" : "Card Nickname (e.g., Personal Visa)"}
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-500 transition-colors"
            />
          </div>

          {(type === "visa" || type === "mastercard" || type === "debit_card") && (
            <div>
              <label className="text-xs text-neutral-400 mb-2 block">Last 4 Digits (optional)</label>
              <input
                type="text"
                placeholder="1234"
                maxLength={4}
                value={last4}
                onChange={(e) => setLast4(e.target.value.replace(/\D/g, ""))}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-500 transition-colors"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const earnCards = [
  {
    icon: "💰",
    title: "Ad Revenue",
    desc: "Earn money from ads shown on your videos and reels.",
    earning: "$0.25 per 1k views",
    enabled: false,
    requirement: "1,000 followers + 10K min views/month",
  },
  {
    icon: "⭐",
    title: "Creator Badges",
    desc: "Fans can send you badges during live videos.",
    earning: "$1 – $20 per badge",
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
    earning: "$2 – $15/month per subscriber",
    enabled: false,
    requirement: "10,000 followers",
  },
];

const stats = [
  { label: "Total Earnings", value: "$24.50", change: "+12%", positive: true },
  { label: "This Month", value: "$6.80", change: "+5%", positive: true },
  { label: "Views", value: "124K", change: "+32%", positive: true },
  { label: "Estimated Next Payout", value: "$3.40", change: "Apr 30", positive: true },
];

export default function MonetizePage() {
  const { user, updateProfile } = useAuth();
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showAddPayment, setShowAddPayment] = useState(false);

  const handleApply = async () => {
    if (!user) return;

    setApplying(true);
    await new Promise((r) => setTimeout(r, 2000)); // Simulate processing time
    setApplying(false);
    setApplied(true);

    // Update user profile to enable monetization
    updateProfile({ isMonetized: true });

    // Show success message or redirect could go here
    console.log("Monetization application successful!");
  };

  const handleAddPayment = (method: Omit<PaymentMethod, "id" | "isDefault">) => {
    if (!user) return;
    const newMethod: PaymentMethod = {
      ...method,
      id: `pm_${Date.now()}`,
      isDefault: user.paymentMethods.length === 0,
    };
    updateProfile({ paymentMethods: [...user.paymentMethods, newMethod] });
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
                    Earn money from your content! You need at least <strong>1,000 followers</strong> and <strong>10,000 post views</strong> in the last 60 days to apply for monetization.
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
              <span>💳</span> Payout Methods
            </h2>
            <div className="flex flex-col gap-3 mb-4">
              {user?.paymentMethods && user.paymentMethods.length > 0 ? (
                user.paymentMethods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between bg-neutral-800 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">
                        {method.type === "binance" ? "🔵" : method.type === "visa" ? "💳" : method.type === "mastercard" ? "💳" : "💳"}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{method.label}</p>
                        {method.last4 && <p className="text-xs text-neutral-400">Ending in {method.last4}</p>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {method.isDefault && (
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">Default</span>
                      )}
                      <button className="text-blue-400 text-sm font-semibold hover:text-blue-300">Edit</button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-neutral-400">No payout methods added yet.</p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowAddPayment(true)}
                className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Add Payout Method
              </button>
            </div>
            <div className="mt-4 pt-4 border-t border-neutral-800">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-300">Payout schedule</span>
                <span className="text-neutral-400">Monthly (last business day)</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-neutral-300">Minimum payout</span>
                <span className="text-neutral-400">$10.00</span>
              </div>
            </div>
          </div>

          {showAddPayment && (
            <PaymentMethodModal
              onClose={() => setShowAddPayment(false)}
              onSave={handleAddPayment}
            />
          )}
        </div>
      </main>
    </div>
  );
}

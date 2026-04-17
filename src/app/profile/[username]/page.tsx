"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";
import CallModal from "@/components/ui/CallModal";

const playSound = () => {
  // Create a simple beep sound using Web Audio API
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.2);
};

export default function UserProfilePage() {
  const { username } = useParams();
  const router = useRouter();
  const { user, MOCK_USERS, isFollowing, followUser, unfollowUser, sendMessage } = useAuth();
  const [showCallModal, setShowCallModal] = useState(false);
  const [callTarget, setCallTarget] = useState<"audio" | "video">("audio");
  const [showMessageInput, setShowMessageInput] = useState(false);
  const [messageText, setMessageText] = useState("");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  // Show loading or redirect if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Redirecting to login...</div>
      </div>
    );
  }

  // Find the profile user from MOCK_USERS
  const profileUser = MOCK_USERS.find((u) => u.username === username) || MOCK_USERS[0];

  const following = isFollowing(profileUser.id);
  const isOwnProfile = user?.id === profileUser.id;

  const handleFollowToggle = () => {
    if (following) {
      unfollowUser(profileUser.id);
    } else {
      followUser(profileUser.id);
      playSound(); // Sound on follow
    }
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    sendMessage(profileUser.id, messageText);
    setMessageText("");
    setShowMessageInput(false);
  };

  const startCall = (type: "audio" | "video") => {
    const canCall = profileUser.callPermission === "everyone" ||
                   (profileUser.callPermission === "followers" && following);
    if (canCall) {
      setCallTarget(type);
      setShowCallModal(true);
    } else {
      alert(`${profileUser.displayName} only allows calls from ${profileUser.callPermission === "followers" ? "followers" : profileUser.callPermission}.`);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      {showCallModal && (
        <CallModal
          targetUser={profileUser}
          callType={callTarget}
          onClose={() => setShowCallModal(false)}
        />
      )}

      <main className="md:ml-64 pb-20 md:pb-4">
        <div className="max-w-[935px] mx-auto">
          {/* Cover Photo */}
          <div className="relative h-40 md:h-56 bg-gradient-to-r from-purple-800 via-pink-700 to-orange-600 overflow-hidden" />

          {/* Profile Header */}
          <div className="px-4 md:px-6">
            {/* Avatar row */}
            <div className="flex items-end justify-between -mt-12 mb-4">
              <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-black overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl md:text-4xl font-bold">
                  {profileUser.displayName[0].toUpperCase()}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mb-2">
                {isOwnProfile ? (
                  <>
                    <button className="px-4 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                      Edit profile
                    </button>
                    <button className="px-4 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                      Share profile
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleFollowToggle}
                      className={`px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 ${following ? "bg-neutral-800 text-white hover:bg-neutral-700" : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90"}`}
                    >
                      {following ? "Following" : "Follow"}
                      {!following && (
                        <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded border border-white/30" title="Verified ID">ID</span>
                      )}
                    </button>
                    <button
                      onClick={() => setShowMessageInput(true)}
                      className="px-4 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors flex items-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.75c0-1.054.219-2.06.6-2.985a3.601 3.601 0 013.3-1.523c1.494.276 2.595 1.466 2.624 2.871.031.448-.358.826-.746.826h-4.778c-.681 0-1.301-.405-1.531-1.005A3.749 3.749 0 013 8.75z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.75C3 7.696 3.696 7 4.75 7h14.5c1.054 0 1.75.696 1.75 1.75v12.5c0 1.054-.696 1.75-1.75 1.75H4.75A1.75 1.75 0 013 20.25V8.75z" />
                      </svg>
                      Message
                    </button>
                    <div className="relative group">
                      <button
                        onClick={() => startCall("audio")}
                        className="px-3 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors"
                        title="Audio call"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 2.485 2.099 4.5 4.688 4.5 1.935 0 3.597-1.126 4.312-2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      </button>
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-neutral-800 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Audio call</span>
                    </div>
                    <div className="relative group">
                      <button
                        onClick={() => startCall("video")}
                        className="px-3 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors"
                        title="Video call"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.5h3.94a3.75 3.75 0 013.72 3.02l.013.04c.088.134.137.295.137.464v.75a3.75 3.75 0 01-3.75 3.75H8.25a3.75 3.75 0 01-3.75-3.75v-.75c0-.169.049-.33.137-.464l.014-.04A3.75 3.75 0 005.59 19.52H2.25c-1.138 0-2.25-.495-2.25-1.102V13.5a3.75 3.75 0 013.75-3.75h3.28z" />
                        </svg>
                      </button>
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-neutral-800 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Video call</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Name + stats */}
            <div className="mb-4">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{profileUser.displayName}</h1>
                {profileUser.verified && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-400">
                    <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                )}
                {profileUser.isMonetized && (
                  <span className="text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-full font-semibold">Monetized</span>
                )}
                <span className="text-xs text-neutral-500 px-2 py-0.5 rounded border border-neutral-700">ID: {profileUser.id}</span>
              </div>
              <p className="text-neutral-400 text-sm">@{profileUser.username}</p>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mb-4">
              <div><span className="font-bold">{profileUser.posts}</span> <span className="text-neutral-400 text-sm">posts</span></div>
              <div><span className="font-bold">{profileUser.followers.toLocaleString()}</span> <span className="text-neutral-400 text-sm">followers</span></div>
              <div><span className="font-bold">{profileUser.following.toLocaleString()}</span> <span className="text-neutral-400 text-sm">following</span></div>
            </div>

            {/* Bio */}
            <div className="mb-6">
              {profileUser.bio.split("\n").map((line, i) => (
                <p key={i} className="text-sm text-neutral-300">{line}</p>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="flex gap-4 overflow-x-auto pb-2 mb-4 border-b border-neutral-800 px-4 md:px-6 scrollbar-hide">
            {["Travel", "Food", "Art", "Selfies", "Moments"].map((label) => (
              <div key={label} className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer">
                <div className="w-16 h-16 rounded-full border-2 border-neutral-700 flex items-center justify-center overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-neutral-700 to-neutral-600" />
                </div>
                <span className="text-xs text-neutral-400">{label}</span>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex border-b border-neutral-800">
            {["Posts", "Reels", "Tagged"].map((tab) => (
              <button key={tab} className="flex-1 py-3 text-xs font-semibold tracking-widest uppercase flex items-center justify-center transition-colors text-neutral-500 hover:text-neutral-300">
                {tab}
              </button>
            ))}
          </div>

          {/* Empty Grid placeholder */}
          <div className="flex flex-col items-center justify-center py-20 text-neutral-500">
            <p className="text-lg font-semibold">No posts yet</p>
            <p className="text-sm">When {profileUser.displayName} shares posts, you&apos;ll see them here.</p>
          </div>

          {/* Message Input Modal */}
          {showMessageInput && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
                  <button onClick={() => setShowMessageInput(false)} className="text-neutral-400 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <h2 className="font-semibold">New Message</h2>
                  <button onClick={handleSendMessage} className="text-blue-400 font-semibold text-sm hover:text-blue-300">Send</button>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                      {profileUser.displayName[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{profileUser.displayName}</p>
                      <p className="text-xs text-neutral-500">@{profileUser.username}</p>
                    </div>
                  </div>
                  <textarea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type a message..."
                    rows={4}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

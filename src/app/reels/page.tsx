"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";

// Demo video URLs (in a real app, these would be actual video files)
const demoVideos = [
  "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
  "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
  "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4",
  "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_10mb.mp4",
];

const reels = [
  {
    id: 1,
    username: "alice_92",
    avatar: "A",
    caption: "Sunset vibes in Goa 🌅 #travel #sunset #goa",
    likes: 45200,
    comments: 892,
    shares: 1230,
    views: 452000,
    videoUrl: demoVideos[0],
    isAd: false,
  },
  {
    id: 2,
    username: "Sponsored",
    avatar: "S",
    caption: "🔥 Download SuperApp – The best app for 2026! #ad",
    likes: 0,
    comments: 0,
    shares: 0,
    views: 0,
    gradient: "from-blue-600 via-cyan-500 to-teal-400",
    isAd: true,
    adCta: "Download Now",
  },
  {
    id: 3,
    username: "bob_dev",
    avatar: "B",
    caption: "Coding from the mountains ⛰️ Best office ever! #dev #remote",
    likes: 28900,
    comments: 504,
    shares: 780,
    views: 289000,
    videoUrl: demoVideos[1],
    isAd: false,
  },
  {
    id: 4,
    username: "carol_art",
    avatar: "C",
    caption: "Speed painting session 🎨 Drop a ❤️ if you want the final result!",
    likes: 89300,
    comments: 2104,
    shares: 4500,
    views: 893000,
    videoUrl: demoVideos[2],
    isAd: false,
  },
  {
    id: 5,
    username: "Sponsored",
    avatar: "S",
    caption: "☕ Try BrewMaster Coffee – 30% off your first order! #ad #coffee",
    likes: 0,
    comments: 0,
    shares: 0,
    views: 0,
    gradient: "from-amber-800 via-amber-600 to-yellow-500",
    isAd: true,
    adCta: "Shop Now",
  },
  {
    id: 6,
    username: "dave_photo",
    avatar: "D",
    caption: "Shot on phone. No edits. India is beautiful 🇮🇳 #photography",
    likes: 134000,
    comments: 3210,
    shares: 8900,
    views: 1340000,
    videoUrl: demoVideos[3],
    isAd: false,
  },
  {
    id: 7,
    username: "live_streamer",
    avatar: "L",
    caption: "🔴 LIVE: Coding session! Join and ask questions! #coding #live",
    likes: 25600,
    comments: 890,
    shares: 2300,
    views: 45600,
    videoUrl: demoVideos[0],
    isAd: false,
    isLive: true,
  },
];

function formatCount(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

type Reel = typeof reels[number];

function ReelCard({ reel, isActive }: { reel: Reel; isActive: boolean }) {
  const router = useRouter();
  const { user, followUser, unfollowUser, isFollowing } = useAuth();

  const [liked, setLiked] = useState(() => {
    // Check if this reel was liked (stored in localStorage)
    const likedReels = JSON.parse(localStorage.getItem("liked_reels") || "[]");
    return likedReels.includes(reel.id);
  });
  const [likeCount, setLikeCount] = useState(() => {
    // Get like count from localStorage or use reel.likes
    const storedLikes = localStorage.getItem(`reel_likes_${reel.id}`);
    return storedLikes ? parseInt(storedLikes) : reel.likes;
  });
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [showComments, setShowComments] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [videoQuality, setVideoQuality] = useState<"low" | "medium" | "high">("medium");
  const [autoplay, setAutoplay] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [reelComments, setReelComments] = useState(() => [
    { id: 1, username: "alice_92", text: "Amazing video! 🔥", likes: 12, liked: false, timestamp: Date.now() - 3600000 },
    { id: 2, username: "bob_dev", text: "Love the editing!", likes: 8, liked: false, timestamp: Date.now() - 7200000 },
    { id: 3, username: "carol_art", text: "So creative! 🎨", likes: 15, liked: false, timestamp: Date.now() - 10800000 },
  ]);
  const [newReelComment, setNewReelComment] = useState("");
  const [commentSort, setCommentSort] = useState<"latest" | "oldest">("latest");

  const reelUserId = reel.id.toString();
  const following = isFollowing(reelUserId);



  const handleLike = () => {
    const newLiked = !liked;
    const newLikeCount = newLiked ? likeCount + 1 : likeCount - 1;

    setLiked(newLiked);
    setLikeCount(newLikeCount);

    // Store like state and count in localStorage
    const likedReels = JSON.parse(localStorage.getItem("liked_reels") || "[]");
    if (newLiked) {
      likedReels.push(reel.id);
    } else {
      const index = likedReels.indexOf(reel.id);
      if (index > -1) likedReels.splice(index, 1);
    }
    localStorage.setItem("liked_reels", JSON.stringify(likedReels));
    localStorage.setItem(`reel_likes_${reel.id}`, newLikeCount.toString());
  };

  const handleProfileClick = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    router.push(`/profile/${reel.username}`);
  };

  const handleFollowToggle = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (following) {
      unfollowUser(reelUserId);
    } else {
      followUser(reelUserId);
    }
  };

  const handleComment = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setShowComments(true);
  };

  const handleShare = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setShowShareModal(true);
  };

  const addReelComment = () => {
    if (!newReelComment.trim() || !user) return;
    const comment = {
      id: Date.now(),
      username: user.username,
      text: newReelComment,
      likes: 0,
      liked: false,
      timestamp: Date.now(),
    };
    setReelComments([comment, ...reelComments]);
    setNewReelComment("");
  };

  const handleReelCommentLike = (commentId: number) => {
    setReelComments(reelComments.map(comment => {
      if (comment.id === commentId) {
        const newLiked = !comment.liked;
        return {
          ...comment,
          liked: newLiked,
          likes: newLiked ? comment.likes + 1 : Math.max(0, comment.likes - 1)
        };
      }
      return comment;
    }));
  };

  const sortedComments = [...reelComments].sort((a, b) => {
    return commentSort === "latest" ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
  });

  return (
    <div className={`relative w-full h-full flex-shrink-0 transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-40"}`}>
      {/* Video element */}
      {!reel.isAd && reel.videoUrl ? (
        <video
          className="w-full h-full object-cover"
          src={reel.videoUrl}
          muted={muted}
          autoPlay={isActive && playing}
          loop
          playsInline

        />
      ) : (
        /* Ad or fallback gradient */
        <div className={`w-full h-full bg-gradient-to-b ${reel.gradient || "from-gray-400 to-gray-600"} absolute inset-0`} />
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      {/* Live badge */}
      {reel.isLive && (
        <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          LIVE
        </div>
      )}

      {/* Ad badge */}
      {reel.isAd && (
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/30">
          Sponsored
        </div>
      )}

      {/* Play/Pause tap area */}
      <div className="absolute inset-0 flex items-center justify-center" onClick={() => setPlaying((p) => !p)}>
        {!playing && (
          <div className="w-16 h-16 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8 ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        )}
      </div>

      {/* Right Actions */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6">
        {/* Avatar */}
        {!reel.isAd && (
          <button onClick={handleProfileClick} className="relative hover:opacity-80 transition-opacity">
            <div className={`w-11 h-11 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-base`}>
              {reel.avatar}
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold">+</div>
          </button>
        )}

        {/* Like */}
        <button onClick={handleLike} className="flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} className={`w-8 h-8 transition-colors ${liked ? "text-red-500" : "text-white"}`}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          {!reel.isAd && <span className="text-white text-xs font-semibold">{formatCount(likeCount)}</span>}
        </button>

        {/* Comment */}
        {!reel.isAd && (
          <button onClick={handleComment} className="flex flex-col items-center gap-1 hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
            </svg>
            <span className="text-white text-xs font-semibold">{formatCount(reel.comments)}</span>
          </button>
        )}

        {/* Share */}
        {!reel.isAd && (
          <button onClick={handleShare} className="flex flex-col items-center gap-1 hover:opacity-70 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
            <span className="text-white text-xs font-semibold">{formatCount(reel.shares)}</span>
          </button>
        )}

        {/* Views */}
        {!reel.isAd && reel.views !== undefined && (
          <button className="flex flex-col items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-white text-xs font-semibold">{formatCount(reel.views)}</span>
          </button>
        )}

        {/* Mute */}
        <button onClick={() => setMuted((m) => !m)} className="flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
            {muted ? (
              <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM17.78 9.22a.75.75 0 10-1.06 1.06L18.44 12l-1.72 1.72a.75.75 0 001.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 101.06-1.06L20.56 12l1.72-1.72a.75.75 0 00-1.06-1.06l-1.72 1.72-1.72-1.72z" />
            ) : (
              <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM18.584 5.106a.75.75 0 011.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 11-1.06-1.06 8.25 8.25 0 000-11.668.75.75 0 010-1.06z" />
            )}
          </svg>
        </button>

        {/* Settings */}
        <button onClick={() => setShowSettingsModal(true)} className="flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a6.759 6.759 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>

        {/* Follow (for non-ad reels) */}
        {!reel.isAd && (
          <button
            onClick={handleFollowToggle}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all hover:bg-white/10 ${following ? "text-green-400 bg-green-400/10" : "text-white bg-white/5 hover:bg-white/20"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={following ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2.5 2.5 0 01-2.5 2.5H7.5A2.5 2.5 0 015 11m14 0v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9" />
            </svg>
            <span className="text-xs font-bold">{following ? "Following" : "Follow"}</span>
          </button>
        )}

        {/* More */}
        <button>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
            <path fillRule="evenodd" d="M4.5 12a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm6 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm6 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-8 left-4 right-16">
        <div className="flex items-center gap-2 mb-2">
          <button onClick={handleProfileClick} className="font-semibold text-sm hover:underline flex items-center gap-2">
            <span>{reel.username}</span>
            {reel.isLive && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-red-400 font-bold">LIVE</span>
              </div>
            )}
            {!reel.isAd && !reel.isLive && (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3 text-white/70">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            )}
          </button>
          {reel.isAd && <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Ad</span>}
          {!reel.isAd && reel.views !== undefined && (
            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">
              {reel.isLive ? `Watching: ${formatCount(reel.views)}` : `ID: ${reel.id}`}
            </span>
          )}
        </div>
        <p className="text-sm text-white/90 line-clamp-2">{reel.caption}</p>
        {reel.isAd && "adCta" in reel && (
          <button className="mt-3 flex items-center gap-2 bg-white text-black font-semibold text-sm px-5 py-2 rounded-xl hover:bg-neutral-100 transition-colors">
            {reel.adCta}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </button>
        )}

        {/* View count at bottom */}
        {!reel.isAd && reel.views !== undefined && (
          <div className="flex items-center gap-2 mt-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path fillRule="evenodd" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
            </svg>
            <p className="text-xs text-white/70">
              {reel.isLive ? `${formatCount(reel.views)} watching` : `${formatCount(reel.views)} views`}
            </p>
          </div>
        )}

        {/* Music ticker */}
        {!reel.isAd && (
          <div className="flex items-center gap-2 mt-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4 flex-shrink-0">
              <path fillRule="evenodd" d="M19.952 1.651a.75.75 0 01.298.599V16.303a3 3 0 01-2.176 2.884l-1.32.377a2.553 2.553 0 11-1.403-4.909l2.311-.66a1.5 1.5 0 001.088-1.442V6.994l-9 2.572v9.737a3 3 0 01-2.176 2.884l-1.32.377a2.553 2.553 0 11-1.402-4.909l2.31-.66a1.5 1.5 0 001.088-1.442V9.017 5.25a.75.75 0 01.544-.721l10.5-3a.75.75 0 01.658.122z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-white/70 truncate">Original audio · {reel.username}</p>
          </div>
        )}
      </div>

      {/* Comment Modal */}
      {showComments && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
              <h2 className="font-semibold">Comments</h2>
              <button onClick={() => setShowComments(false)} className="text-neutral-400 hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Sort Options */}
            <div className="px-5 py-2 border-b border-neutral-800">
              <div className="flex gap-2">
                <button
                  onClick={() => setCommentSort("latest")}
                  className={`px-3 py-1 text-xs rounded-full ${commentSort === "latest" ? "bg-white text-black" : "bg-neutral-800 text-white"}`}
                >
                  Latest
                </button>
                <button
                  onClick={() => setCommentSort("oldest")}
                  className={`px-3 py-1 text-xs rounded-full ${commentSort === "oldest" ? "bg-white text-black" : "bg-neutral-800 text-white"}`}
                >
                  Oldest
                </button>
              </div>
            </div>

            <div className="overflow-y-auto max-h-[50vh]">
              {/* Add Comment */}
              {user && (
                <div className="p-4 border-b border-neutral-800">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newReelComment}
                      onChange={(e) => setNewReelComment(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addReelComment()}
                      placeholder="Add a comment..."
                      className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500"
                    />
                    <button
                      onClick={addReelComment}
                      disabled={!newReelComment.trim()}
                      className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                    >
                      Post
                    </button>
                  </div>
                </div>
              )}

              {/* Comments List */}
              <div className="p-4 space-y-4">
                {sortedComments.length === 0 ? (
                  <div className="text-center text-neutral-500 py-8">
                    <p className="text-sm">Be the first to comment on this reel.</p>
                  </div>
                ) : (
                  sortedComments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {comment.username[0].toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="bg-neutral-900 rounded-lg p-3">
                          <p className="text-sm">
                            <span className="font-semibold mr-1">{comment.username}</span>
                            {comment.text}
                          </p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-xs text-neutral-500">
                              {new Date(comment.timestamp).toLocaleDateString()}
                            </span>
                            <button
                              onClick={() => handleReelCommentLike(comment.id)}
                              className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1"
                            >
                              <span>{comment.likes} likes</span>
                            </button>
                            <button className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
                              Reply
                            </button>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleReelCommentLike(comment.id)}
                        className="text-neutral-500 hover:text-red-500 transition-colors mt-3"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={comment.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
              <h2 className="font-semibold">Share</h2>
              <button onClick={() => setShowShareModal(false)} className="text-neutral-400 hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="text-center">
                <p className="text-sm text-neutral-400 mb-4">Share this reel</p>
              </div>

              {/* Share Options */}
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    📱
                  </div>
                  <span className="text-sm font-medium">Messages</span>
                </button>

                <button className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    📘
                  </div>
                  <span className="text-sm font-medium">Facebook</span>
                </button>

                <button className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center">
                    🐦
                  </div>
                  <span className="text-sm font-medium">Twitter</span>
                </button>

                <button className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    📎
                  </div>
                  <span className="text-sm font-medium">Copy Link</span>
                </button>
              </div>

              {/* Copy Link Section */}
              <div className="border-t border-neutral-800 pt-4">
                <p className="text-sm text-neutral-400 mb-2">Or copy link</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={`https://instran.com/reel/${reel.id}`}
                    readOnly
                    className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white outline-none"
                  />
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`https://instran.com/reel/${reel.id}`);
                      // Could add toast notification here
                    }}
                    className="px-4 py-2 bg-neutral-800 text-white font-semibold rounded-lg hover:bg-neutral-700 transition-colors text-sm"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
              <h2 className="font-semibold">Video Settings</h2>
              <button onClick={() => setShowSettingsModal(false)} className="text-neutral-400 hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 space-y-6">
              {/* Video Quality */}
              <div>
                <label className="text-sm font-medium text-white mb-3 block">Video Quality</label>
                <div className="flex gap-2">
                  {["low", "medium", "high"].map((quality) => (
                    <button
                      key={quality}
                      onClick={() => setVideoQuality(quality as "low" | "medium" | "high")}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                        videoQuality === quality ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                      }`}
                    >
                      {quality}
                    </button>
                  ))}
                </div>
              </div>

              {/* Autoplay */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">Autoplay</span>
                <button
                  onClick={() => setAutoplay(!autoplay)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${autoplay ? "bg-purple-600" : "bg-neutral-600"}`}
                >
                  <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${autoplay ? "translate-x-5" : "translate-x-0"}`} />
                </button>
              </div>

              {/* Volume */}
              <div>
                <label className="text-sm font-medium text-white mb-3 block">Volume</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-neutral-400 mt-1">
                  <span>0%</span>
                  <span>{Math.round(volume * 100)}%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ReelsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedTab, setFeedTab] = useState<"foryou" | "following">("foryou");
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const scrollTop = containerRef.current.scrollTop;
    const height = containerRef.current.clientHeight;
    const idx = Math.round(scrollTop / height);
    setActiveIndex(idx);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      <div className="md:ml-64 h-screen relative overflow-hidden">
        {/* Tabs */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex gap-1 bg-black/40 backdrop-blur-md rounded-full p-1">
          <button onClick={() => setFeedTab("foryou")} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${feedTab === "foryou" ? "bg-white text-black" : "text-white"}`}>For You</button>
          <button onClick={() => setFeedTab("following")} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${feedTab === "following" ? "bg-white text-black" : "text-white"}`}>Following</button>
        </div>

        {/* Reels container - snap scroll */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="h-full overflow-y-scroll snap-y snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {reels.map((reel, i) => (
            <div key={reel.id} className="h-screen w-full snap-start snap-always flex-shrink-0 relative">
              <ReelCard reel={reel} isActive={i === activeIndex} />
            </div>
          ))}
        </div>

        {/* Scroll indicator dots */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-1.5">
          {reels.map((_, i) => (
            <div key={i} className={`rounded-full transition-all ${i === activeIndex ? "w-1.5 h-4 bg-white" : "w-1.5 h-1.5 bg-white/40"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

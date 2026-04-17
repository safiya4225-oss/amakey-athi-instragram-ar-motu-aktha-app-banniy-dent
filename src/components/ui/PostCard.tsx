"use client";

import { useState, useRef } from "react";
import { useAuth } from "@/context/AuthContext";

interface Post {
  id: number;
  username: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  timeAgo: string;
  gradient: string;
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      className={`w-7 h-7 transition-colors ${filled ? "text-red-500" : "text-white"}`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="w-7 h-7 text-white"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z"
      />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="w-7 h-7 text-white"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
      />
    </svg>
  );
}

function BookmarkIcon({ saved }: { saved: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={saved ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      className="w-7 h-7 text-white"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
      />
    </svg>
  );
}

export default function PostCard({ post }: { post: Post }) {
  const postRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const [liked, setLiked] = useState(() => {
    // Check if this post was liked (stored in localStorage)
    const likedPosts = JSON.parse(localStorage.getItem("liked_posts") || "[]");
    return likedPosts.includes(post.id);
  });
  const [likeCount, setLikeCount] = useState(() => {
    // Load like count from localStorage or use default
    const stored = localStorage.getItem(`post_likes_${post.id}`);
    return stored ? parseInt(stored) : post.likes;
  });
  const [showHearts, setShowHearts] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [comments, setComments] = useState([
    { id: 1, username: "alice_92", text: "Beautiful! 😍", likes: 5, liked: false },
    { id: 2, username: "bob_dev", text: "Great shot!", likes: 2, liked: false },
    { id: 3, username: "carol_art", text: "Love this ❤️", likes: 8, liked: false },
    { id: 4, username: "dave_photo", text: "Amazing photography skills!", likes: 12, liked: false },
    { id: 5, username: "emma_art", text: "This is pure art! 🎨", likes: 6, liked: false },
    { id: 6, username: "frank_dev", text: "Code and creativity combined perfectly", likes: 9, liked: false },
  ]);
  const [newComment, setNewComment] = useState("");



  const playSound = () => {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  const handleLike = () => {
    const newLiked = !liked;
    const newLikeCount = newLiked ? likeCount + 1 : likeCount - 1;

    setLiked(newLiked);
    setLikeCount(newLikeCount);

    // Play sound effect and show animation
    if (newLiked) {
      playSound();
      setShowHearts(true);
      setTimeout(() => setShowHearts(false), 1000);
    }

    // Store like state and count in localStorage
    const likedPosts = JSON.parse(localStorage.getItem("liked_posts") || "[]");
    if (newLiked) {
      likedPosts.push(post.id);
    } else {
      const index = likedPosts.indexOf(post.id);
      if (index > -1) likedPosts.splice(index, 1);
    }
    localStorage.setItem("liked_posts", JSON.stringify(likedPosts));
    localStorage.setItem(`post_likes_${post.id}`, newLikeCount.toString());
  };

  const handleComment = () => {
    setShowComments(!showComments);
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank');
    setShowShareModal(false);
  };

  const shareToTwitter = () => {
    const text = `Check out this post: ${post.caption}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank');
    setShowShareModal(false);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
      setShowShareModal(false);
    } catch (err) {
      alert('Failed to copy link');
    }
  };

  const shareToWhatsApp = () => {
    const text = `Check out this post: ${post.caption} ${window.location.href}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setShowShareModal(false);
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    const comment = {
      id: Date.now(),
      username: user?.username || "guest_user",
      text: newComment,
      likes: 0,
      liked: false,
    };
    setComments([comment, ...comments]);
    setNewComment("");
    // Play sound effect for comment
    playSound();
  };

  const handleCommentLike = (commentId: number) => {
    setComments(comments.map(comment => {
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

  return (
    <article ref={postRef} className="border-b border-neutral-800 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-1 py-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-gradient-to-br ${post.gradient}`}
          >
            {post.avatar}
          </div>
          <div>
            <p className="text-sm font-semibold">{post.username}</p>
            <p className="text-xs text-neutral-500">{post.timeAgo}</p>
          </div>
        </div>
        <button className="text-white px-2 py-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M4.5 12a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm6 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm6 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Image / Placeholder */}
      <div
        className={`w-full aspect-square bg-gradient-to-br ${post.image} rounded-sm`}
      />

      {/* Actions */}
      <div className="flex items-center justify-between px-1 pt-3">
        <div className="flex items-center gap-4">
          <div className="relative">
            <button onClick={handleLike} className="hover:opacity-70 transition-opacity active:scale-125 transform transition-transform">
              <HeartIcon filled={liked} />
            </button>
            {showHearts && (
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute animate-ping"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-30px)`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 text-red-500"
                    >
                      <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button onClick={handleComment} className="hover:opacity-70 transition-opacity">
            <CommentIcon />
          </button>
          <button onClick={handleShare} className="hover:opacity-70 transition-opacity">
            <ShareIcon />
          </button>
        </div>
        <button
          onClick={() => setSaved((s) => !s)}
          className="hover:opacity-70 transition-opacity"
        >
          <BookmarkIcon saved={saved} />
        </button>
      </div>

      {/* Likes */}
      <div className="px-1 pt-2">
        <p className="text-sm font-semibold">{likeCount.toLocaleString()} likes</p>
      </div>

      {/* Caption */}
      <div className="px-1 pt-1">
        <p className="text-sm">
          <span className="font-semibold mr-1">{post.username}</span>
          {post.caption}
        </p>
      </div>

      {/* Comments */}
      <div className="px-1 pt-1">
        <button onClick={handleComment} className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors">
          View all {post.comments} comments
        </button>
      </div>

      {/* Comment Section */}
      {showComments && (
        <div className="border-t border-neutral-800 mt-2 pt-3">
          {/* Add Comment */}
          <div className="px-1 pb-3 flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addComment()}
              placeholder="Add a comment..."
              className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500"
            />
            <button
              onClick={addComment}
              disabled={!newComment.trim()}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              Post
            </button>
          </div>

          {/* Comments List */}
          <div className="space-y-3 px-1 max-h-60 overflow-y-auto">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {comment.username[0].toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold mr-1">{comment.username}</span>
                    {comment.text}
                  </p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-neutral-500">2h</span>
                    <button
                      onClick={() => handleCommentLike(comment.id)}
                      className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
                    >
                      {comment.likes} likes
                    </button>
                    <button className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => handleCommentLike(comment.id)}
                  className="text-neutral-500 hover:text-red-500 transition-colors"
                >
                  <HeartIcon filled={comment.liked} />
                </button>
              </div>
            ))}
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
                <p className="text-sm text-neutral-400 mb-4">Share this post</p>
              </div>

              {/* Share Options */}
              <div className="grid grid-cols-2 gap-3">
                <button onClick={shareToWhatsApp} className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    📱
                  </div>
                  <span className="text-sm font-medium">WhatsApp</span>
                </button>

                <button onClick={shareToFacebook} className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    📘
                  </div>
                  <span className="text-sm font-medium">Facebook</span>
                </button>

                <button onClick={shareToTwitter} className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center">
                    🐦
                  </div>
                  <span className="text-sm font-medium">Twitter</span>
                </button>

                <button onClick={copyLink} className="flex flex-col items-center gap-2 p-4 bg-neutral-900 rounded-xl hover:bg-neutral-800 transition-colors">
                  <div className="w-10 h-10 bg-neutral-600 rounded-full flex items-center justify-center">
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
                    value={`https://instran.com/post/${post.id}`}
                    readOnly
                    className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white outline-none"
                  />
                  <button className="px-4 py-2 bg-neutral-800 text-white font-semibold rounded-lg hover:bg-neutral-700 transition-colors text-sm">
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const tabs = ["Posts", "Reels", "Tagged"];
const videoTabs = ["Most Popular", "Latest"];

interface ProfilePost {
  id: number;
  gradient: string;
  isVideo: boolean;
  views?: number;
  likes?: number;
  timestamp?: number;
}

const profilePosts: ProfilePost[] = [
  { id: 1, gradient: "from-rose-400 via-fuchsia-500 to-indigo-500", isVideo: false, views: 0, likes: 1243, timestamp: 1700000000000 },
  { id: 2, gradient: "from-cyan-400 via-blue-500 to-purple-600", isVideo: true, views: 45200, likes: 892, timestamp: 1700001000000 },
  { id: 3, gradient: "from-amber-400 via-orange-500 to-red-500", isVideo: false, views: 0, likes: 210, timestamp: 1700002000000 },
  { id: 4, gradient: "from-green-400 via-teal-500 to-cyan-600", isVideo: false, views: 0, likes: 876, timestamp: 1700003000000 },
  { id: 5, gradient: "from-violet-400 via-purple-500 to-pink-500", isVideo: true, views: 12800, likes: 456, timestamp: 1700004000000 },
  { id: 6, gradient: "from-yellow-400 via-orange-400 to-red-400", isVideo: false, views: 0, likes: 432, timestamp: 1700005000000 },
  { id: 7, gradient: "from-indigo-400 via-blue-500 to-cyan-400", isVideo: false, views: 0, likes: 678, timestamp: 1700006000000 },
  { id: 8, gradient: "from-pink-400 via-rose-500 to-red-500", isVideo: true, views: 25600, likes: 1234, timestamp: 1700007000000 },
  { id: 9, gradient: "from-teal-400 via-green-500 to-emerald-400", isVideo: false, views: 0, likes: 321, timestamp: 1700008000000 },
];

function EditProfileModal({ onClose }: { onClose: () => void }) {
  const { user, updateProfile } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName ?? "");
  const [username, setUsername] = useState(user?.username ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [callPermission, setCallPermission] = useState(user?.callPermission ?? "everyone");
  const [videoVisibility, setVideoVisibility] = useState(user?.videoVisibility ?? "public");
  const [allowDownload, setAllowDownload] = useState(user?.allowDownload ?? true);
  const avatarRef = useRef<HTMLInputElement>(null);
  const coverRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user?.avatar ?? null);
  const [coverPreview, setCoverPreview] = useState<string | null>(user?.coverPhoto ?? null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAvatarPreview(URL.createObjectURL(file));
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setCoverPreview(URL.createObjectURL(file));
  };

  const handleSave = () => {
    updateProfile({ displayName, username, bio, avatar: avatarPreview, coverPhoto: coverPreview, callPermission, videoVisibility, allowDownload });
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
          <h2 className="font-semibold">Edit Profile</h2>
          <button onClick={handleSave} className="text-blue-400 font-semibold text-sm hover:text-blue-300">Save</button>
        </div>

        <div className="p-5 flex flex-col gap-5">
          {/* Cover photo */}
          <div>
            <label className="text-xs text-neutral-400 mb-2 block">Cover photo</label>
            <div
              className="relative h-28 rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => coverRef.current?.click()}
            >
              {coverPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-purple-800 to-pink-700" />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                  <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z" />
                  <path fillRule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 01-3 3h-15a3 3 0 01-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 001.11-.71l.822-1.315a2.942 2.942 0 012.332-1.39zM6.75 12.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0zm12-1.5a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                </svg>
              </div>
              <input ref={coverRef} type="file" accept="image/*" className="hidden" onChange={handleCoverChange} />
            </div>
          </div>

          {/* Avatar */}
          <div className="flex items-center gap-4">
            <div
              className="relative cursor-pointer group flex-shrink-0"
              onClick={() => avatarRef.current?.click()}
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-neutral-900">
                {avatarPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold">
                    {(displayName || username || "U")[0].toUpperCase()}
                  </div>
                )}
              </div>
              <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                  <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z" />
                  <path fillRule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 01-3 3h-15a3 3 0 01-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 001.11-.71l.822-1.315a2.942 2.942 0 012.332-1.39zM6.75 12.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0zm12-1.5a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                </svg>
              </div>
              <input ref={avatarRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>
            <div>
              <p className="font-semibold text-sm">{username}</p>
              <button onClick={() => avatarRef.current?.click()} className="text-blue-400 text-sm font-semibold hover:text-blue-300">
                Change profile photo
              </button>
            </div>
          </div>

          {/* Fields */}
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs text-neutral-400 mb-1 block">Display Name</label>
              <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-500" />
            </div>
            <div>
              <label className="text-xs text-neutral-400 mb-1 block">Username</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">@</span>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-neutral-900 border border-neutral-700 rounded-xl pl-8 pr-4 py-2.5 text-sm text-white outline-none focus:border-neutral-500" />
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-400 mb-1 block">Bio</label>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-500 resize-none" />
              <p className="text-xs text-neutral-600 mt-1 text-right">{bio.length}/150</p>
            </div>
            <div>
              <label className="text-xs text-neutral-400 mb-1 block">Who can call you</label>
              <select value={callPermission} onChange={(e) => setCallPermission(e.target.value as "everyone" | "followers" | "nobody")} className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-500">
                <option value="everyone">Everyone</option>
                <option value="followers">Followers only</option>
                <option value="nobody">Nobody</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-neutral-400 mb-1 block">Video visibility</label>
              <select value={videoVisibility} onChange={(e) => setVideoVisibility(e.target.value as "public" | "private")} className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-neutral-500">
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="allowDownload" checked={allowDownload} onChange={(e) => setAllowDownload(e.target.checked)} className="w-4 h-4 text-purple-600 bg-neutral-900 border-neutral-700 rounded focus:ring-purple-500" />
              <label htmlFor="allowDownload" className="text-sm text-white">Allow downloads on my videos</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { user, logout, MOCK_USERS, followUser, unfollowUser, isFollowing } = useAuth();
  const router = useRouter();

  const handleSuggestedUserClick = (username: string) => {
    router.push(`/profile/${username}`);
  };
  const [activeTab, setActiveTab] = useState("Posts");
  const [videoTab, setVideoTab] = useState<"popular" | "latest">("popular");
  const [showEdit, setShowEdit] = useState(false);
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [showFollowingModal, setShowFollowingModal] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  // Show loading if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Redirecting to login...</div>
      </div>
    );
  }

  const displayUser = user;

  const isOwnProfile = true;

  // Get suggested users to follow (mock users that the current user isn't following)
  const suggestedUsers = MOCK_USERS.filter((u) => u.id !== user.id && !isFollowing(u.id.toString())).slice(0, 3);

  // Force re-render when follower counts change by using a key based on counts
  const followerCount = displayUser.followers;
  const followingCount = displayUser.following;

  // Filter posts based on active tab
  const getFilteredPosts = () => {
    let filtered = profilePosts;

    if (activeTab === "Posts") {
      filtered = profilePosts.filter(p => !p.isVideo);
    } else if (activeTab === "Reels") {
      filtered = profilePosts.filter(p => p.isVideo);
      // Sort by video tab
      if (videoTab === "popular") {
        filtered = [...filtered].sort((a, b) => (b.views || 0) - (a.views || 0));
      } else {
        filtered = [...filtered].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      }
    } else if (activeTab === "Tagged") {
      // Mock tagged posts - just show a couple
      filtered = profilePosts.filter(p => p.id === 1 || p.id === 4);
    }

    return filtered;
  };

  const filteredPosts = getFilteredPosts();

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      {showEdit && <EditProfileModal onClose={() => setShowEdit(false)} />}

      <main className="md:ml-64 pb-20 md:pb-4">
        <div className="max-w-[935px] mx-auto">
          {/* Cover Photo */}
          <div className="relative h-40 md:h-56 bg-gradient-to-r from-purple-800 via-pink-700 to-orange-600 overflow-hidden">
            {displayUser.coverPhoto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={displayUser.coverPhoto} alt="Cover" className="w-full h-full object-cover" />
            )}
            {user && (
              <button
                onClick={() => setShowEdit(true)}
                className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-xl text-xs font-semibold text-white hover:bg-black/70 transition-colors flex items-center gap-1.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                </svg>
                Edit cover
              </button>
            )}
          </div>

          {/* Profile Header */}
          <div className="px-4 md:px-6">
            {/* Avatar row */}
            <div className="flex items-end justify-between -mt-12 mb-4">
              <div
                className="relative cursor-pointer group"
                onClick={user ? () => setShowEdit(true) : undefined}
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-black overflow-hidden">
                  {displayUser.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={displayUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl md:text-4xl font-bold">
                      {(displayUser.displayName || displayUser.username || "U")[0].toUpperCase()}
                    </div>
                  )}
                </div>
                {user && (
                  <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                      <path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z" />
                      <path fillRule="evenodd" d="M9.344 3.071a49.52 49.52 0 015.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 01-3 3h-15a3 3 0 01-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 001.11-.71l.822-1.315a2.942 2.942 0 012.332-1.39zM6.75 12.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0zm12-1.5a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex gap-2 mb-2">
               {user ? (
                <>
                  <button onClick={() => setShowEdit(true)} className="px-4 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                    Edit profile
                  </button>
                  <button onClick={logout} className="px-3 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => {}} className={`px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90`}>
                    Follow
                    <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded border border-white/30" title="Verified ID">ID</span>
                  </button>
                  <button className="px-4 py-1.5 text-sm font-semibold rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                    Message
                  </button>
                </>
              )}
              </div>
            </div>

            {/* Name + stats */}
            <div className="mb-4">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{displayUser.displayName}</h1>
                {displayUser.verified && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-400">
                    <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                )}
                {displayUser.isMonetized && (
                  <span className="text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-full font-semibold">Monetized</span>
                )}
              </div>
              <p className="text-neutral-400 text-sm">@{displayUser.username}</p>
              {user && (
                <p className="text-xs text-neutral-600 mt-1">User ID: {displayUser.id}</p>
              )}
            </div>

            {/* Stats */}
            <div className="flex gap-8 mb-4">
              <div><span className="font-bold">{displayUser.posts}</span> <span className="text-neutral-400 text-sm">posts</span></div>
              <button onClick={() => setShowFollowersModal(true)} className="hover:opacity-80 transition-opacity">
                <span className="font-bold">{displayUser.followers.toLocaleString()}</span> <span className="text-neutral-400 text-sm">followers</span>
              </button>
              <button onClick={() => setShowFollowingModal(true)} className="hover:opacity-80 transition-opacity">
                <span className="font-bold">{displayUser.following.toLocaleString()}</span> <span className="text-neutral-400 text-sm">following</span>
              </button>
            </div>

            {/* Bio */}
            <div className="mb-6">
              {displayUser.bio.split("\n").map((line, i) => (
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
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-neutral-700 flex items-center justify-center">
                <span className="text-2xl text-neutral-600">+</span>
              </div>
              <span className="text-xs text-neutral-400">New</span>
            </div>
          </div>

          {/* Suggested Users (only show on own profile if not following many) */}
          {isOwnProfile && suggestedUsers.length > 0 && (
            <div className="mb-6 px-4 md:px-6">
              <h3 className="text-lg font-semibold mb-4">Suggested for you</h3>
              <div className="grid grid-cols-3 gap-4">
                {suggestedUsers.map((suggestedUser) => (
                  <div key={suggestedUser.id} className="flex flex-col items-center gap-3 p-4 bg-neutral-900 rounded-xl border border-neutral-800 cursor-pointer hover:bg-neutral-800 transition-colors" onClick={() => handleSuggestedUserClick(suggestedUser.username)}>
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg font-bold">
                      {suggestedUser.displayName[0].toUpperCase()}
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-sm">{suggestedUser.displayName}</p>
                      <p className="text-xs text-neutral-400">@{suggestedUser.username}</p>
                      <p className="text-xs text-neutral-500 mt-1">{suggestedUser.followers.toLocaleString()} followers</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        followUser(suggestedUser.id.toString());
                      }}
                      className="w-full py-1.5 text-sm font-semibold rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 transition-opacity"
                    >
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Main Tabs */}
          <div className="flex border-b border-neutral-800">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-3 text-xs font-semibold tracking-widest uppercase flex items-center justify-center transition-colors ${activeTab === tab ? "border-t-2 border-white text-white" : "text-neutral-500 hover:text-neutral-300"}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* Video Sub-tabs (only show when Reels tab is active) */}
          {activeTab === "Reels" && (
            <div className="flex border-b border-neutral-800">
              {videoTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setVideoTab(tab === "Most Popular" ? "popular" : "latest")}
                  className={`flex-1 py-2 text-xs font-medium tracking-wide flex items-center justify-center transition-colors ${videoTab === (tab === "Most Popular" ? "popular" : "latest") ? "border-b-2 border-white text-white" : "text-neutral-500 hover:text-neutral-300"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          {/* Grid */}
          <div className="grid grid-cols-3 gap-0.5">
            {filteredPosts.map((post) => (
              <div key={post.id} className="relative group cursor-pointer overflow-hidden" style={{ aspectRatio: "1/1" }}>
                <div className={`w-full h-full bg-gradient-to-br ${post.gradient} min-h-[100px]`} />
                {post.isVideo && (
                  <div className="absolute top-2 right-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-5 h-5 drop-shadow">
                      <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
                    </svg>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <span className="text-white font-semibold text-sm flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                    </svg>
                    {post.views ? (post.views >= 1000 ? (post.views / 1000).toFixed(1) + "K" : post.views) : "0"}
                  </span>
                  {post.isVideo && post.views !== undefined && post.views > 0 && (
                    <span className="text-white font-semibold text-sm flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M12 3v1.5m-4.5 0H6m12 9a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                      </svg>
                      {post.views >= 1000 ? (post.views / 1000).toFixed(1) + "K" : post.views}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Followers Modal */}
          {showFollowersModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
                  <h2 className="font-semibold">Followers</h2>
                  <button onClick={() => setShowFollowersModal(false)} className="text-neutral-400 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="overflow-y-auto max-h-[60vh]">
                  {displayUser.followers > 0 ? (
                    // Mock followers list - in real app this would come from API
                    MOCK_USERS.filter(u => u.id !== displayUser.id).slice(0, Math.min(5, displayUser.followers)).map((follower) => (
                      <div key={follower.id} className="flex items-center justify-between p-4 border-b border-neutral-800 hover:bg-neutral-900 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                            {follower.displayName[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{follower.displayName}</p>
                            <p className="text-xs text-neutral-500">@{follower.username}</p>
                          </div>
                        </div>
                        {isOwnProfile && (
                          <button className="px-3 py-1 text-xs font-semibold bg-neutral-800 text-white rounded-lg hover:bg-neutral-700 transition-colors">
                            Remove
                          </button>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-neutral-500">
                      <p>No followers yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Following Modal */}
          {showFollowingModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
                  <h2 className="font-semibold">Following</h2>
                  <button onClick={() => setShowFollowingModal(false)} className="text-neutral-400 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="overflow-y-auto max-h-[60vh]">
                  {displayUser.following > 0 ? (
                    // Mock following list - in real app this would come from API
                    MOCK_USERS.filter(u => u.id !== displayUser.id).slice(0, Math.min(5, displayUser.following)).map((followed) => (
                      <div key={followed.id} className="flex items-center justify-between p-4 border-b border-neutral-800 hover:bg-neutral-900 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                            {followed.displayName[0].toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{followed.displayName}</p>
                            <p className="text-xs text-neutral-500">@{followed.username}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => unfollowUser(followed.id.toString())}
                          className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90 transition-colors"
                        >
                          Following
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-neutral-500">
                      <p>Not following anyone yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

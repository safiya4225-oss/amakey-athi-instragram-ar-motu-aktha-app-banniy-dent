import Sidebar from "@/components/layout/Sidebar";
import Stories from "@/components/ui/Stories";
import PostCard from "@/components/ui/PostCard";

const posts = [
  {
    id: 1,
    username: "alice_92",
    avatar: "A",
    image: "from-rose-400 via-fuchsia-500 to-indigo-500",
    caption: "Golden hour vibes 🌅 Nothing beats this view after a long hike!",
    likes: 1243,
    comments: 47,
    timeAgo: "2 hours ago",
    gradient: "from-rose-400 to-pink-600",
  },
  {
    id: 2,
    username: "bob_dev",
    avatar: "B",
    image: "from-cyan-400 via-blue-500 to-purple-600",
    caption: "Just shipped a new feature 🚀 The grind never stops. #coding #webdev",
    likes: 892,
    comments: 31,
    timeAgo: "5 hours ago",
    gradient: "from-blue-400 to-cyan-500",
  },
  {
    id: 3,
    username: "carol_art",
    avatar: "C",
    image: "from-amber-400 via-orange-500 to-red-500",
    caption: "New painting finished! 🎨 Spent 3 days on this one. What do you think?",
    likes: 3478,
    comments: 156,
    timeAgo: "8 hours ago",
    gradient: "from-orange-400 to-amber-500",
  },
  {
    id: 4,
    username: "dave_photo",
    avatar: "D",
    image: "from-green-400 via-teal-500 to-cyan-600",
    caption: "Morning fog over the mountains. 📸 #landscape #photography #nature",
    likes: 5621,
    comments: 203,
    timeAgo: "1 day ago",
    gradient: "from-green-400 to-teal-500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      {/* Main Content */}
      <main className="md:ml-64 px-0 md:px-8 max-w-xl mx-auto md:mx-0 md:max-w-none">
        <div className="max-w-[470px] mx-auto pt-4 pb-20 md:pb-4 px-4 md:px-0">
          {/* Mobile Header */}
          <div className="flex items-center justify-between md:hidden mb-4">
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
              InstaClone
            </span>
            <div className="flex gap-4">
              <button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-7 h-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
              </button>
              <button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-7 h-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Stories */}
          <div className="mb-6 border-b border-neutral-800 pb-4">
            <Stories />
          </div>

          {/* Posts Feed */}
          <div className="flex flex-col gap-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

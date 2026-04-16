"use client";

const stories = [
  { id: 1, username: "your_story", isYou: true, avatar: "Y", seen: false },
  { id: 2, username: "alice_92", isYou: false, avatar: "A", seen: false },
  { id: 3, username: "bob_dev", isYou: false, avatar: "B", seen: false },
  { id: 4, username: "carol_art", isYou: false, avatar: "C", seen: true },
  { id: 5, username: "dave_photo", isYou: false, avatar: "D", seen: true },
  { id: 6, username: "eva_travel", isYou: false, avatar: "E", seen: false },
  { id: 7, username: "frank_food", isYou: false, avatar: "F", seen: true },
  { id: 8, username: "grace_style", isYou: false, avatar: "G", seen: false },
];

const gradients = [
  "from-yellow-400 via-pink-500 to-purple-600",
  "from-orange-400 via-red-500 to-pink-500",
  "from-purple-500 via-pink-500 to-orange-400",
  "from-blue-400 via-cyan-400 to-green-400",
];

export default function Stories() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide px-1">
      {stories.map((story, i) => (
        <div
          key={story.id}
          className="flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0"
        >
          <div
            className={`p-[2px] rounded-full ${
              !story.seen
                ? `bg-gradient-to-tr ${gradients[i % gradients.length]}`
                : "bg-neutral-700"
            }`}
          >
            <div className="bg-black p-[2px] rounded-full">
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold bg-gradient-to-br ${gradients[i % gradients.length]}`}
              >
                {story.isYou ? (
                  <div className="relative">
                    <span>{story.avatar}</span>
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
                      +
                    </span>
                  </div>
                ) : (
                  story.avatar
                )}
              </div>
            </div>
          </div>
          <span className="text-xs text-neutral-300 truncate max-w-[60px] text-center">
            {story.isYou ? "Your story" : story.username}
          </span>
        </div>
      ))}
    </div>
  );
}

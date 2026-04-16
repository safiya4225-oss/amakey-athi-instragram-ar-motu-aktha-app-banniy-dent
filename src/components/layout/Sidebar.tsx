"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import CreatePostModal from "@/components/ui/CreatePostModal";

const navItems = [
  {
    href: "/",
    label: "Home",
    icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={active ? 0 : 2} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    href: "/explore",
    label: "Explore",
    icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={active ? 0 : 2} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
  {
    href: "/reels",
    label: "Reels",
    icon: (_active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 8l6 4-6 4V8z" />
      </svg>
    ),
  },
  {
    href: "/monetize",
    label: "Monetize",
    icon: (_active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    href: "/profile",
    label: "Profile",
    icon: (_active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const [showCreate, setShowCreate] = useState(false);

  const handleCreate = () => {
    if (!user) { router.push("/login"); return; }
    setShowCreate(true);
  };

  return (
    <>
      {showCreate && <CreatePostModal onClose={() => setShowCreate(false)} />}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-64 bg-black border-r border-neutral-800 px-3 py-6 z-40">
        {/* Logo */}
        <div className="px-3 mb-8">
          <Link href="/">
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
              InstaClone
            </span>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.label} href={item.href} className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-neutral-900 ${active ? "font-bold" : "font-normal"}`}>
                {item.icon(active)}
                <span className="text-base">{item.label}</span>
              </Link>
            );
          })}

          {/* Create button */}
          <button
            onClick={handleCreate}
            className="flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-neutral-900 font-normal mt-1"
          >
            <div className="w-6 h-6 rounded-lg border-2 border-white flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
            <span className="text-base">Create</span>
          </button>
        </nav>

        {/* Auth / User at bottom */}
        {user ? (
          <Link href="/profile" className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-neutral-900 cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
              {user.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
                  {(user.displayName || user.username)[0].toUpperCase()}
                </div>
              )}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user.displayName}</p>
              <p className="text-xs text-neutral-500 truncate">@{user.username}</p>
            </div>
          </Link>
        ) : (
          <div className="flex flex-col gap-2 px-3">
            <Link href="/login" className="w-full py-2 text-center bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity">
              Log in
            </Link>
            <Link href="/register" className="w-full py-2 text-center bg-neutral-800 text-white font-semibold rounded-xl text-sm hover:bg-neutral-700 transition-colors">
              Sign up
            </Link>
          </div>
        )}
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-neutral-800 flex justify-around items-center py-2 z-40">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.label} href={item.href} className={`flex flex-col items-center transition-opacity ${active ? "opacity-100" : "opacity-60"}`}>
              {item.icon(active)}
            </Link>
          );
        })}
        {/* Create button - mobile */}
        <button onClick={handleCreate} className="opacity-90">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
        </button>
      </nav>
    </>
  );
}

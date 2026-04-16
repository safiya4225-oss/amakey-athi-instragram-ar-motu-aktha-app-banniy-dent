"use client";

import { User } from "@/context/AuthContext";

interface CallModalProps {
  targetUser: User;
  callType: "audio" | "video";
  onClose: () => void;
}

export default function CallModal({ targetUser, callType, onClose }: CallModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-sm overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${callType === "audio" ? "bg-green-400" : "bg-blue-400"} animate-pulse`} />
            <span className="text-sm font-semibold capitalize">{callType} call</span>
          </div>
          <button onClick={onClose} className="text-neutral-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Call info */}
        <div className="p-8 flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl font-bold mb-4 ring-4 ring-purple-500/30">
            {targetUser.displayName[0].toUpperCase()}
          </div>

          <h3 className="text-xl font-bold mb-1">{targetUser.displayName}</h3>
          <p className="text-sm text-neutral-400 mb-6">@{targetUser.username}</p>

          {/* Simulated call timer */}
          <div className="text-2xl font-mono mb-6 text-green-400">00:00</div>

          {/* Call controls */}
          <div className="flex items-center gap-6">
            {/* Mute */}
            <button className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-neutral-700 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            </button>

            {/* End Call */}
            <button
              onClick={onClose}
              className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                <path d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path fillRule="evenodd" d="M19.293 8.707a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-2.293-2.293a1 1 0 011.414-1.414L12 14.586l6.293-6.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>

            {/* Speaker / Camera toggle */}
            {callType === "video" && (
              <button className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-neutral-700 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
              </button>
            )}
          </div>

          <p className="text-xs text-neutral-500 mt-6">Calling {targetUser.displayName}... ({callType})</p>
        </div>
      </div>
    </div>
  );
}

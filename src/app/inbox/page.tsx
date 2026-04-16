"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";
import type { Conversation } from "@/context/AuthContext";

export default function InboxPage() {
  const { user, conversations, sendMessage } = useAuth();
  const [selectedConvo, setSelectedConvo] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (!newMessage.trim() || !selectedConvo) return;
    sendMessage(selectedConvo.participant.id, newMessage);
    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      <main className="md:ml-64 px-4 pt-6 pb-20 md:pb-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">Inbox</h1>

          <div className="flex flex-col md:flex-row gap-4 h-[70vh]">
            {/* Conversations list */}
            <div className="w-full md:w-80 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col">
              <div className="p-4 border-b border-neutral-800">
                <h2 className="font-semibold">Messages</h2>
              </div>
              <div className="flex-1 overflow-y-auto">
                {conversations.length === 0 ? (
                  <div className="p-4 text-center text-neutral-500 text-sm">
                    No messages yet. Start a conversation!
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedConvo(conv)}
                      className={`w-full p-4 flex items-center gap-3 hover:bg-neutral-800 transition-colors border-b border-neutral-800/50 ${selectedConvo?.id === conv.id ? "bg-neutral-800" : ""}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                        {conv.participant.displayName[0].toUpperCase()}
                      </div>
                      <div className="flex-1 text-left overflow-hidden">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-sm truncate">{conv.participant.displayName}</p>
                          <span className="text-xs text-neutral-500">
                            {new Date(conv.lastMessageTime).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 truncate">{conv.lastMessage}</p>
                      </div>
                      {conv.unread > 0 && (
                        <span className="w-5 h-5 bg-blue-500 rounded-full text-xs text-white flex items-center justify-center">
                          {conv.unread}
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat area */}
            <div className="flex-1 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col">
              {selectedConvo ? (
                <>
                  {/* Chat header */}
                  <div className="p-4 border-b border-neutral-800 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                      {selectedConvo.participant.displayName[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{selectedConvo.participant.displayName}</p>
                      <p className="text-xs text-neutral-500">@{selectedConvo.participant.username}</p>
                    </div>
                  </div>

                  {/* Messages (mock) */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    <div className="text-center text-neutral-500 text-xs">
                      Start of conversation with {selectedConvo.participant.displayName}
                    </div>
                  </div>

                  {/* Message input */}
                  <div className="p-4 border-t border-neutral-800">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Type a message..."
                        className="flex-1 bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors"
                      />
                      <button
                        onClick={handleSend}
                        className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-neutral-500">
                  <p>Select a conversation to start chatting</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

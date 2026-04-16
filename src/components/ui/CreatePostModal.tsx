"use client";

import { useState, useRef } from "react";

type CreateTab = "photo" | "video" | "story" | "reel";

interface CreatePostModalProps {
  onClose: () => void;
}

const tabs: { id: CreateTab; label: string; icon: React.ReactNode }[] = [
  {
    id: "photo",
    label: "Photo",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
  },
  {
    id: "video",
    label: "Video",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    id: "reel",
    label: "Reel",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 8l6 4-6 4V8z" />
      </svg>
    ),
  },
  {
    id: "story",
    label: "Story",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
      </svg>
    ),
  },
];

export default function CreatePostModal({ onClose }: CreatePostModalProps) {
  const [activeTab, setActiveTab] = useState<CreateTab>("photo");
  const [step, setStep] = useState<"upload" | "edit" | "details">("upload");
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    setStep("edit");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handlePost = () => {
    // In a real app this would upload to server
    alert("Post shared! (Demo mode)");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
          <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="font-semibold text-base">
            {step === "upload" ? "Create new post" : step === "edit" ? "Edit" : "New post"}
          </h2>
          {step === "details" ? (
            <button onClick={handlePost} className="text-blue-400 font-semibold text-sm hover:text-blue-300">
              Share
            </button>
          ) : step === "edit" ? (
            <button onClick={() => setStep("details")} className="text-blue-400 font-semibold text-sm hover:text-blue-300">
              Next
            </button>
          ) : (
            <div className="w-6" />
          )}
        </div>

        {/* Tab selector (only on upload step) */}
        {step === "upload" && (
          <div className="flex border-b border-neutral-800">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "text-white border-t-2 border-white"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Upload Step */}
        {step === "upload" && (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            className={`m-4 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center py-16 gap-4 transition-colors cursor-pointer ${
              dragOver ? "border-blue-500 bg-blue-500/10" : "border-neutral-700 hover:border-neutral-500"
            }`}
            onClick={() => fileRef.current?.click()}
          >
            <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center">
              {activeTab === "photo" && (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-neutral-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              )}
              {(activeTab === "video" || activeTab === "reel") && (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-neutral-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                </svg>
              )}
              {activeTab === "story" && (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-neutral-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                </svg>
              )}
            </div>
            <div className="text-center">
              <p className="font-semibold text-base mb-1">
                {activeTab === "photo" ? "Drag photos here" : activeTab === "story" ? "Drag photo/video here" : "Drag video here"}
              </p>
              <p className="text-neutral-500 text-sm">
                {activeTab === "video" ? "MP4, MOV up to 1 hour" : activeTab === "reel" ? "MP4, MOV up to 90 seconds" : "JPG, PNG, WEBP"}
              </p>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm px-5 py-2 rounded-xl transition-colors">
              Select from device
            </button>
            <input
              ref={fileRef}
              type="file"
              accept={activeTab === "photo" ? "image/*" : activeTab === "story" ? "image/*,video/*" : "video/*"}
              className="hidden"
              onChange={handleFileInput}
            />
          </div>
        )}

        {/* Edit Step - preview */}
        {step === "edit" && preview && (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Preview" className="w-full aspect-square object-cover" />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button className="bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-white hover:bg-black/80 transition-colors">
                Crop
              </button>
              <button className="bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-white hover:bg-black/80 transition-colors">
                Filter
              </button>
              <button className="bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-white hover:bg-black/80 transition-colors">
                Adjust
              </button>
            </div>
          </div>
        )}

        {/* Details Step */}
        {step === "details" && (
          <div className="p-5 flex flex-col gap-4">
            {preview && (
              <div className="flex gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write a caption..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-neutral-500 outline-none resize-none"
                  rows={4}
                />
              </div>
            )}
            {!preview && (
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none resize-none"
                rows={4}
              />
            )}
            <div className="border-t border-neutral-800 pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">Add location</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="bg-neutral-800 rounded-lg px-3 py-1.5 text-sm text-white placeholder-neutral-500 outline-none w-36"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">Tag people</span>
                <button className="text-sm text-blue-400 hover:text-blue-300">Add</button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">Add music</span>
                <button className="text-sm text-blue-400 hover:text-blue-300">Add</button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-300">Audience</span>
                <span className="text-sm text-neutral-400">Everyone</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

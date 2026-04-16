"use client";

export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`${sizeClasses[size]} relative`}>
        {/* Cute Instagram-style logo */}
        <svg viewBox="0 0 48 48" fill="none" className={`w-full h-full drop-shadow-lg`}>
          {/* Outer rounded square (camera body) */}
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="12"
            fill="url(#logo-gradient)"
            stroke="white"
            strokeWidth="2.5"
          />
          {/* Inner rounded square (lens housing) */}
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            rx="8"
            fill="white"
            stroke="url(#inner-gradient)"
            strokeWidth="1.5"
          />
          {/* Center circle (lens) */}
          <circle cx="24" cy="24" r="10" fill="url(#lens-gradient)" />
          {/* Lens outer ring */}
          <circle cx="24" cy="24" r="9" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          {/* Lens shine - cute dot */}
          <circle cx="20" cy="20" r="2" fill="white" opacity="0.8" />
          {/* Sparkle effects */}
          <g className="animate-pulse">
            <circle cx="30" cy="16" r="1.5" fill="white" opacity="0.9" />
            <circle cx="18" cy="30" r="1" fill="white" opacity="0.7" />
            <circle cx="32" cy="32" r="1" fill="white" opacity="0.6" />
          </g>
          {/* Small heart badge on the corner */}
          <g transform="translate(32, 14)">
            <path
              d="M4 3c-1.5 0-2 1.5-2 1.5L0 4l-2 1c0 0-1-1.5-2-1.5-1.933 0-3 1.3-3 3.25 0 1.5.75 2.25 1.5 2.75 0 0 .5 1 1.75 1 2 0 3.25-1 3.25-3.25 0-1.75-1-2.25-1-2.25s1 1 1.5 1c1 0 1.75-.75 1.75-1.25 0.5 0.5 1.5 1.25 1.5 2.5 0 2-1.917 3.25-3.75 3.25z"
              fill="#FF2E63"
              transform="scale(1.2)"
            />
          </g>
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop stopColor="#8338ec" />
              <stop offset="50%" stopColor="#ff006e" />
              <stop offset="100%" stopColor="#fb5607" />
            </linearGradient>
            <linearGradient id="inner-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop stopColor="#e0aaff" />
              <stop offset="100%" stopColor="#ff85e1" />
            </linearGradient>
            <radialGradient id="lens-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7209b7" />
              <stop offset="100%" stopColor="#3a0ca3" />
            </radialGradient>
          </defs>
        </svg>
        {/* Cute blush marks */}
        <div className="absolute -bottom-1 -right-1 flex gap-0.5">
          <div className="w-2 h-1.5 bg-pink-500/50 rounded-full blur-[0.5px]" />
          <div className="w-2 h-1.5 bg-pink-500/50 rounded-full blur-[0.5px]" />
        </div>
      </div>
      <span className={`font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent ${textSizes[size]}`}>
        Instran
      </span>
    </div>
  );
}

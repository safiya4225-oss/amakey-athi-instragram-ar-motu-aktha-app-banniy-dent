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
        {/* Super Cute Modern Logo */}
        <svg viewBox="0 0 48 48" fill="none" className={`w-full h-full drop-shadow-lg`}>
          {/* Main circular body with gradient */}
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="url(#main-gradient)"
            stroke="white"
            strokeWidth="2"
          />

          {/* Inner circle with pattern */}
          <circle
            cx="24"
            cy="24"
            r="14"
            fill="white"
            stroke="url(#border-gradient)"
            strokeWidth="1.5"
          />

          {/* Camera lens */}
          <circle cx="24" cy="20" r="6" fill="url(#lens-gradient)" />
          <circle cx="24" cy="20" r="5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />

          {/* Lens reflection */}
          <ellipse cx="22" cy="18" rx="1.5" ry="1" fill="white" opacity="0.9" />

          {/* Cute eyes */}
          <circle cx="20" cy="16" r="1.2" fill="#2D3748" />
          <circle cx="28" cy="16" r="1.2" fill="#2D3748" />
          <circle cx="20.5" cy="15.5" r="0.3" fill="white" />
          <circle cx="28.5" cy="15.5" r="0.3" fill="white" />

          {/* Smile */}
          <path
            d="M 19 22 Q 24 26 29 22"
            stroke="#2D3748"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Blush cheeks */}
          <ellipse cx="17" cy="20" rx="2" ry="1.5" fill="#FEB2B2" opacity="0.6" />
          <ellipse cx="31" cy="20" rx="2" ry="1.5" fill="#FEB2B2" opacity="0.6" />

          {/* Sparkle effects around the logo */}
          <g className="animate-pulse">
            <path d="M 12 8 L 13 10 L 15 9 L 13 11 L 12 13 L 11 11 L 9 12 L 11 10 Z" fill="#FFD700" opacity="0.8" />
            <path d="M 36 10 L 37 12 L 39 11 L 37 13 L 36 15 L 35 13 L 33 14 L 35 12 Z" fill="#FFD700" opacity="0.6" />
            <circle cx="8" cy="24" r="1.5" fill="#FF69B4" opacity="0.7" />
            <circle cx="40" cy="24" r="1" fill="#FF69B4" opacity="0.9" />
          </g>

          {/* Gradient definitions */}
          <defs>
            <radialGradient id="main-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF6B9D" />
              <stop offset="50%" stopColor="#C44569" />
              <stop offset="100%" stopColor="#F093FB" />
            </radialGradient>
            <linearGradient id="border-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop stopColor="#F093FB" />
              <stop offset="100%" stopColor="#F5576C" />
            </linearGradient>
            <radialGradient id="lens-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4C51BF" />
              <stop offset="100%" stopColor="#2D3748" />
            </radialGradient>
          </defs>
        </svg>

        {/* Cute floating hearts */}
        <div className="absolute -top-2 -right-2 animate-bounce">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#FF69B4" className="opacity-80">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      </div>
      <span className={`font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent ${textSizes[size]}`}>
        Instran
      </span>
    </div>
  );
}

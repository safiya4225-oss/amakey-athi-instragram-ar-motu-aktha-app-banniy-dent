"use client";

export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`${sizeClasses[size]} relative`}>
        {/* Cute camera logo */}
        <svg viewBox="0 0 48 48" fill="none" className={`w-full h-full drop-shadow-lg`}>
          {/* Outer rounded square */}
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="12"
            fill="url(#logo-gradient)"
            stroke="white"
            strokeWidth="2.5"
          />
          {/* Inner rounded square */}
          <rect
            x="12"
            y="12"
            width="24"
            height="24"
            rx="6"
            fill="black"
            stroke="url(#inner-gradient)"
            strokeWidth="1.5"
          />
          {/* Lens circle */}
          <circle cx="24" cy="24" r="8" fill="url(#lens-gradient)" />
          {/* Lens shine */}
          <circle cx="22" cy="22" r="2" fill="white" opacity="0.6" />
          {/* Heart in corner */}
          <path
            d="M32 14c-2 0-3 1.5-3 1.5l-2-1-2 1c0 0-1-1.5-3-1.5-3.866 0-7.5 2.6-7.5 6.5 0 3 1.5 4.5 3 5.5 0 0 1 2 3.5 2 4 0 6.5-2 6.5-6.5 0-3.5-2-4.5-2-4.5s1 2 3 2c2 0 3.5-1 3.5-2 1 1 3 2.5 3 5 0 4-3.634 6.5-7.5 6.5z"
            fill="#FF1493"
          />
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="logo-gradient" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9333EA" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id="inner-gradient" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F472B6" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
            <radialGradient id="lens-gradient" cx="24" cy="24" r="8" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#3B82F6" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <span className={`font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent ${textSizes[size]}`}>
        Instran
      </span>
    </div>
  );
}

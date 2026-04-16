"use client";

interface AdCardProps {
  brand: string;
  tagline: string;
  cta: string;
  gradient: string;
}

export default function AdCard({ brand, tagline, cta, gradient }: AdCardProps) {
  return (
    <article className="border-b border-neutral-800 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-1 py-3">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center font-bold text-sm`}>
            {brand[0]}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-semibold">{brand}</p>
              <span className="text-xs bg-neutral-800 text-neutral-400 px-1.5 py-0.5 rounded font-medium">Sponsored</span>
            </div>
            <p className="text-xs text-neutral-500">Paid partnership</p>
          </div>
        </div>
        <button className="text-white px-2 py-1 text-xs text-neutral-500 hover:text-white">✕ Hide ad</button>
      </div>

      {/* Ad image / video */}
      <div className={`w-full aspect-square bg-gradient-to-br ${gradient} rounded-sm flex flex-col items-center justify-center gap-3`}>
        <p className="text-white text-2xl font-bold text-center px-8">{tagline}</p>
        <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4">
            <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
          </svg>
          <span className="text-white text-xs font-semibold">Watch video</span>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-3 px-1">
        <button className={`w-full py-2.5 bg-gradient-to-r ${gradient} text-white font-semibold text-sm rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2`}>
          {cta}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
        <p className="text-xs text-neutral-600 text-center mt-1.5">Sponsored · {brand}</p>
      </div>
    </article>
  );
}

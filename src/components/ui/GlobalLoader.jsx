import React from "react";

export default function GlobalLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#04081A] w-full relative overflow-hidden">
      {/* Background grid (matches your other sections) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative flex flex-col items-center z-10">
        {/* Futuristic Spinning Rings */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Outer Cyan Ring */}
          <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#63d2ff] animate-spin shadow-[0_0_15px_rgba(99,210,255,0.4)]"></div>
          {/* Middle Violet Ring (Spins reverse) */}
          <div className="absolute inset-3 rounded-full border-b-2 border-l-2 border-[#a78bfa] animate-spin [animation-direction:reverse] [animation-duration:1.5s]"></div>
          {/* Inner Emerald Ring */}
          <div className="absolute inset-6 rounded-full border-t-2 border-l-2 border-[#34d399] animate-spin [animation-duration:2s]"></div>

          {/* Glowing Core */}
          <div className="w-3 h-3 bg-[#63d2ff] rounded-full animate-pulse shadow-[0_0_20px_#63d2ff]"></div>
        </div>

        {/* Loading Text */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="text-[#63d2ff] font-mono text-sm tracking-[0.25em] uppercase animate-pulse">
            Initializing System
          </div>
          {/* Bouncing dots */}
          <div className="flex gap-1.5" aria-hidden="true">
            <div className="w-1.5 h-1.5 bg-[#63d2ff]/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-1.5 h-1.5 bg-[#a78bfa]/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-1.5 h-1.5 bg-[#34d399]/60 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

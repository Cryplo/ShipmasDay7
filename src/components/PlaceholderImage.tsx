"use client";

import { Reel } from "@/data/reels";

interface PlaceholderImageProps {
  reel: Reel;
}

// Subtle, muted background colors for each month - archival aesthetic
const monthColors: Record<number, string> = {
  1: "#2a2d30", // January - deep slate
  2: "#2d2a30", // February - muted purple-gray
  3: "#2a302d", // March - subtle green-gray
  4: "#30302a", // April - warm gray
  5: "#2d302a", // May - moss gray
  6: "#2a2e30", // June - cool slate
  7: "#302d2a", // July - warm brown-gray
  8: "#302a2d", // August - dusty rose-gray
  9: "#2e302a", // September - sage gray
  10: "#302c2a", // October - earth gray
  11: "#2c2a30", // November - twilight gray
  12: "#2a2c30", // December - winter gray
};

export default function PlaceholderImage({ reel }: PlaceholderImageProps) {
  const bgColor = monthColors[reel.monthNumber] || "#2a2a2a";

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center"
      style={{ backgroundColor: bgColor }}
    >
      {/* Large month number */}
      <div className="text-stone/20 text-[120px] font-mono leading-none select-none">
        {String(reel.monthNumber).padStart(2, "0")}
      </div>

      {/* Month name */}
      <div className="text-stone/30 text-sm tracking-[0.4em] uppercase mt-4 select-none">
        {reel.month}
      </div>

      {/* Instruction for adding meme */}
      <div className="absolute bottom-8 text-center px-6">
        <div className="text-stone/20 text-xs leading-relaxed">
          Replace with your meme
        </div>
        <code className="text-stone/30 text-[10px] mt-1 block font-mono">
          public/memes/{String(reel.monthNumber).padStart(2, "0")}-
          {reel.month.toLowerCase()}.jpg
        </code>
      </div>
    </div>
  );
}

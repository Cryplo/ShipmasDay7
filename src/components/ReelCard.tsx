"use client";

import { useState } from "react";
import Image from "next/image";
import { Reel } from "@/data/reels";
import PlaceholderImage from "./PlaceholderImage";

interface ReelCardProps {
  reel: Reel;
  isActive: boolean;
}

export default function ReelCard({ reel, isActive }: ReelCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Render intro card
  if (reel.isIntro) {
    return (
      <div className="h-screen w-full snap-item flex items-center justify-center p-8">
        <div className="relative w-full max-w-md aspect-[9/16] flex flex-col items-center justify-center">
          <div
            className={`text-center transition-all duration-700 ${
              isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-cream text-2xl md:text-3xl font-light tracking-wide whitespace-pre-line">
              {reel.introText}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Render outro card
  if (reel.isOutro) {
    return (
      <div className="h-screen w-full snap-item flex items-center justify-center p-8">
        <div className="relative w-full max-w-md aspect-[9/16] flex flex-col items-center justify-center">
          <div
            className={`text-center transition-all duration-700 ${
              isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-cream text-2xl md:text-3xl font-light tracking-wide mb-8">
              {reel.outroText}
            </p>
            <a
              href={reel.outroButtonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-cream text-ink font-medium text-sm tracking-wide rounded-full hover:bg-cream/90 transition-colors duration-300"
            >
              {reel.outroButtonText}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full snap-item flex items-center justify-center p-8">
      <div className="relative w-full max-w-md aspect-[9/16] flex flex-col">
        {/* Month label - positioned above the image */}
        <div
          className={`mb-3 text-center transition-opacity duration-500 ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-stone text-xs tracking-[0.3em] uppercase font-mono">
            {reel.month}
          </span>
        </div>

        {/* Image container */}
        <div className="relative flex-1 bg-graphite/20 rounded overflow-hidden">
          {imageError ? (
            <PlaceholderImage reel={reel} />
          ) : (
            <>
              <Image
                src={reel.image}
                alt={`${reel.month} 2025`}
                fill
                className={`object-contain transition-opacity duration-300 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                priority={reel.monthNumber <= 2}
                sizes="(max-width: 768px) 100vw, 448px"
              />
              {/* Loading state - show placeholder until image loads or errors */}
              {!imageLoaded && <PlaceholderImage reel={reel} />}
            </>
          )}
        </div>

        {/* Reel counter - positioned below the image */}
        <div
          className={`mt-3 text-center transition-opacity duration-500 ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-stone/40 text-xs font-mono">
            {String(reel.monthNumber).padStart(2, "0")} / 12
          </span>
        </div>
      </div>
    </div>
  );
}

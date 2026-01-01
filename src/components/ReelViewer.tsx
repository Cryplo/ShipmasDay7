"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { reels, Reel } from "@/data/reels";
import ReelCard from "./ReelCard";

export default function ReelViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);

  // Start audio on first user interaction
  useEffect(() => {
    const startAudio = () => {
      if (!audioStarted && audioRef.current) {
        audioRef.current.play().catch(() => {
          // Autoplay blocked, will try again on next interaction
        });
        setAudioStarted(true);
      }
    };

    window.addEventListener("click", startAudio, { once: true });
    window.addEventListener("scroll", startAudio, { once: true });
    window.addEventListener("keydown", startAudio, { once: true });
    window.addEventListener("touchstart", startAudio, { once: true });

    return () => {
      window.removeEventListener("click", startAudio);
      window.removeEventListener("scroll", startAudio);
      window.removeEventListener("keydown", startAudio);
      window.removeEventListener("touchstart", startAudio);
    };
  }, [audioStarted]);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Navigate to a specific reel
  const navigateToReel = useCallback(
    (index: number) => {
      if (index < 0 || index >= reels.length) return;

      const container = containerRef.current;
      if (!container) return;

      const reelHeight = container.clientHeight;
      const targetScroll = index * reelHeight;

      container.scrollTo({
        top: targetScroll,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });

      setCurrentIndex(index);
    },
    [prefersReducedMotion]
  );

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        navigateToReel(currentIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        navigateToReel(currentIndex - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        navigateToReel(0);
      } else if (e.key === "End") {
        e.preventDefault();
        navigateToReel(reels.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, navigateToReel]);

  // Update current index on scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const reelHeight = container.clientHeight;
      const scrollTop = container.scrollTop;
      const newIndex = Math.round(scrollTop / reelHeight);

      if (newIndex !== currentIndex && newIndex >= 0 && newIndex < reels.length) {
        setCurrentIndex(newIndex);
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [currentIndex]);

  return (
    <div className="relative h-screen w-screen flex items-center justify-center bg-ink">
      {/* Background audio */}
      <audio ref={audioRef} src="/memes/67.mp3" loop />

      {/* Main reel container */}
      <div
        ref={containerRef}
        className="h-screen w-full max-w-2xl overflow-y-auto snap-container hide-scrollbar"
      >
        {reels.map((reel, index) => (
          <ReelCard
            key={reel.monthNumber}
            reel={reel}
            isActive={index === currentIndex}
          />
        ))}
      </div>

      {/* Progress indicator - minimal dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {reels.map((_, index) => (
          <button
            key={index}
            onClick={() => navigateToReel(index)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-cream/80 scale-125"
                : "bg-stone/40 hover:bg-stone/60"
            }`}
            aria-label={reels[index].isIntro ? "Go to intro" : reels[index].isOutro ? "Go to outro" : `Go to ${reels[index].month}`}
          />
        ))}
      </div>

      {/* Year label - top left corner */}
      <div className="fixed top-6 left-6 text-stone/60 text-xs tracking-widest font-mono">
        2025
      </div>

      {/* Navigation hint - bottom */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-stone/40 text-xs tracking-wide">
        <span className="hidden sm:inline">↑↓ or scroll</span>
        <span className="sm:hidden">scroll</span>
      </div>
    </div>
  );
}

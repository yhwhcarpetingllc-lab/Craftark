"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ReelVideo } from "./ReelVideo";

type Reel = { id: string; src: string; poster: string; label: string; className?: string };

/**
 * The reel row. On desktop (lg + mouse) the hovered clip takes the wide slot and the others narrow,
 * animated through grid-template-columns; leaving the row gives the wide slot back to the first clip.
 * Sound is on by default: if the browser refuses audio before any interaction, the clip starts muted
 * and is unmuted on the visitor's first click or key press anywhere on the page.
 */
export function ReelsGrid({ reels }: { reels: Reel[] }) {
  const [active, setActive] = useState(0);
  const soundOn = useRef(true);

  useEffect(() => {
    const unlock = () => {
      if (!soundOn.current) return;
      document.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((v) => {
        if (!v.paused && v.muted) v.muted = false;
      });
    };
    document.addEventListener("click", unlock);
    document.addEventListener("keydown", unlock);
    return () => {
      document.removeEventListener("click", unlock);
      document.removeEventListener("keydown", unlock);
    };
  }, []);

  const wantsSound = useCallback(() => soundOn.current, []);
  const onSoundChange = useCallback((on: boolean) => {
    soundOn.current = on;
  }, []);

  const cols = reels.map((_, i) => (i === active ? "2fr" : "1fr")).join(" ");

  return (
    <div
      style={{ "--reel-cols": cols } as React.CSSProperties}
      onMouseLeave={() => setActive(0)}
      className="mobile-rail mobile-rail-narrow mt-10 grid gap-3.5 sm:grid-cols-2 lg:mt-[57px] lg:aspect-[1208/524] lg:[grid-template-columns:var(--reel-cols)] lg:transition-[grid-template-columns] lg:duration-500 lg:ease-out"
    >
      {reels.map((reel, i) => (
        <ReelVideo key={reel.id} {...reel} onHover={() => setActive(i)} wantsSound={wantsSound} onSoundChange={onSoundChange} />
      ))}
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  label: string;
  className?: string;
  /** Called when the pointer enters the card, so the row can give it the wide slot. */
  onHover?: () => void;
  /** The visitor's sound preference, shared by every reel in the row (true = sound on). */
  wantsSound?: () => boolean;
  onSoundChange?: (on: boolean) => void;
};

/**
 * A project clip that costs only its poster until someone wants it: the MP4 is not requested
 * before the first hover (desktop) or tap (touch), so the home page stays light.
 *
 * Desktop (hover + fine pointer): hovering plays the clip without native controls; clicking toggles
 * the sound, with a speaker icon showing the current state.
 * Touch: tap the play button to load the clip with native controls.
 */
export function ReelVideo(props: Props) {
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return desktop ? <HoverReel {...props} /> : <TapReel {...props} />;
}

const pauseOthers = (e: React.SyntheticEvent<HTMLVideoElement>) =>
  document.querySelectorAll("video").forEach((v) => v !== e.currentTarget && v.pause());

function HoverReel({ src, poster, label, className = "", onHover, wantsSound, onSoundChange }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v || !loaded) return;
    if (!hovered) {
      v.pause();
      return;
    }
    v.muted = wantsSound ? !wantsSound() : false;
    // Browsers refuse audio until the visitor has interacted with the page; start muted then.
    // ReelsGrid unmutes on the first click or key press if sound is still wanted.
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }, [hovered, loaded, wantsSound]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    onSoundChange?.(!v.muted);
  };

  return (
    <div
      className={`relative overflow-hidden rounded-[4px] bg-ink ${className}`}
      onMouseEnter={() => {
        setLoaded(true);
        setHovered(true);
        onHover?.();
      }}
      onMouseLeave={() => setHovered(false)}
    >
      <Image src={poster} alt="" fill sizes="50vw" className="object-cover" />
      {loaded && (
        <video
          ref={video}
          data-reel
          src={src}
          poster={poster}
          loop
          playsInline
          preload="auto"
          aria-label={label}
          onPlay={pauseOthers}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 grid place-items-center bg-gradient-to-t from-black/45 via-black/5 to-transparent transition-opacity duration-300 ${hovered ? "opacity-0" : "opacity-100"}`}
      >
        <span className="grid size-[68px] place-items-center rounded-full bg-sage shadow-[0_10px_30px_rgba(38,48,40,0.25)]">
          <Image src="/icons/play.svg" alt="" width={26} height={26} />
        </span>
      </span>
      <button type="button" onClick={toggle} aria-label={label} aria-pressed={!muted} className="absolute inset-0 cursor-pointer">
        <span
          className={`absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}
        >
          <SpeakerIcon muted={muted} />
        </span>
      </button>
    </div>
  );
}

function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
      {muted ? (
        <>
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </>
      ) : (
        <>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </>
      )}
    </svg>
  );
}

function TapReel({ src, poster, label, className = "" }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative overflow-hidden rounded-[4px] bg-ink ${className}`}>
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="none"
          aria-label={label}
          onPlay={pauseOthers}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <button type="button" aria-label={label} onClick={() => setPlaying(true)} className="group absolute inset-0 grid place-items-center">
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw" className="object-cover" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
          <span className="relative grid size-[68px] place-items-center rounded-full bg-sage shadow-[0_10px_30px_rgba(38,48,40,0.25)] transition-transform group-hover:scale-105">
            <Image src="/icons/play.svg" alt="" width={26} height={26} />
          </span>
        </button>
      )}
    </div>
  );
}

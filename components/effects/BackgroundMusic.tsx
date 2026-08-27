"use client";

import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.25;

    const playAudio = async () => {
      try {
        await audio.play();
      } catch {
        const startAudio = () => {
          audio.play().catch(() => {});
          document.removeEventListener("click", startAudio);
          document.removeEventListener("keydown", startAudio);
          document.removeEventListener("touchstart", startAudio);
        };

        document.addEventListener("click", startAudio);
        document.addEventListener("keydown", startAudio);
        document.addEventListener("touchstart", startAudio);
      }
    };

    playAudio();

    return () => {
      document.removeEventListener("click", playAudio);
      document.removeEventListener("keydown", playAudio);
      document.removeEventListener("touchstart", playAudio);
    };
  }, []);

  return (
    <audio ref={audioRef} src="/sounds/Diagon-Alley.mp3" loop preload="auto" />
  );
}

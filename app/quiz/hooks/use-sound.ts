"use client";

import { useCallback, useRef, useState } from "react";

export const useSound = () => {
  const backgroundMusic = useRef<HTMLAudioElement | null>(null);
  const confettiSound = useRef<HTMLAudioElement | null>(null);

  const [volume, setVolume] = useState(0.09);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const getBackgroundMusic = () => {
    if (!backgroundMusic.current) {
      backgroundMusic.current = new Audio("/sounds/background-music.mp3");
      backgroundMusic.current.loop = true;
    }

    return backgroundMusic.current;
  };

  const getConfettiSound = () => {
    if (!confettiSound.current) {
      confettiSound.current = new Audio("/sounds/confetti.mp3");
    }

    return confettiSound.current;
  };

  const playBackground = async () => {
    const audio = getBackgroundMusic();

    audio.volume = isMuted ? 0 : volume;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Background music could not be played:", error);
    }
  };

 const stopBackground = useCallback(() => {
  if (backgroundMusic.current) {
    backgroundMusic.current.pause();
    backgroundMusic.current.currentTime = 0;
  }

  setIsPlaying(false);
}, []);

  const playConfetti = () => {
    const audio = getConfettiSound();

    audio.volume = isMuted ? 0 : 0.6;
    audio.currentTime = 0;
    void audio.play();
  };

  const stopConfetti = () => {
    if (confettiSound.current) {
      confettiSound.current.pause();
      confettiSound.current.currentTime = 0;
    }
  };

  const changeVolume = (value: number) => {
    const newVolume = Math.max(0, Math.min(1, value));

    setVolume(newVolume);

    if (backgroundMusic.current) {
      backgroundMusic.current.volume = isMuted ? 0 : newVolume;
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const nextMuted = !prev;

      if (backgroundMusic.current) {
        backgroundMusic.current.volume = nextMuted ? 0 : volume;
      }

      return nextMuted;
    });
  };

  return {
    playBackground,
    stopBackground,
    playConfetti,
    stopConfetti,
    changeVolume,
    toggleMute,
    volume,
    isMuted,
    isPlaying,
  };
};
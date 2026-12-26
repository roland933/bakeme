"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import { useSound } from "@/app/quiz/hooks/use-sound";

type AudioContextType = ReturnType<typeof useSound>;

const AudioContext = createContext<AudioContextType | null>(null);

interface AudioProviderProps {
  children: ReactNode;
}

export const AudioProvider = ({ children }: AudioProviderProps) => {
  const sound = useSound();

  return (
    <AudioContext.Provider value={sound}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);

  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }

  return context;
};
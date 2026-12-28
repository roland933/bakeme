"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { usePathname } from "@/i18n/navigation";
import { useSound } from "@/app/quiz/hooks/use-sound";

type AudioContextType = ReturnType<typeof useSound> & {
  quizVisitId: number;
};

const AudioContext = createContext<AudioContextType | null>(null);

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const sound = useSound();
  const pathname = usePathname();

  const previousPathname = useRef(pathname);
  const [quizVisitId, setQuizVisitId] = useState(0);

  useEffect(() => {
    const wasOnQuiz = previousPathname.current.endsWith("/quiz");
    const isOnQuiz = pathname.endsWith("/quiz");

    // Kilépés a kvízből
    if (wasOnQuiz && !isOnQuiz) {
      sound.stopBackground();
    }

    // Új belépés a kvízbe
    if (!wasOnQuiz && isOnQuiz) {
      setQuizVisitId((prev) => prev + 1);
    }

    previousPathname.current = pathname;
  }, [pathname, sound.stopBackground]);

  return (
    <AudioContext.Provider value={{ ...sound, quizVisitId }}>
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

"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

import type { QuizAnswer } from "../types/quiz";
import { useQuizResult } from "../hooks/use-quiz-result";
import QuizButton from "@/components/shared/quiz-button";
import CertificateDialog from "./certificate-dialog";
import { useAudio } from "@/components/providers/audio-provider";
import MainLayout from "@/components/layout/MainLayout";
import ExitButton from "@/app/quiz/components/exit-button";

interface QuizResultProps {
  answers: QuizAnswer[];
  onRestart: () => void;
}

const QuizResult = ({ answers, onRestart }: QuizResultProps) => {
  const t = useTranslations("Quiz");
  const { winningPastries } = useQuizResult(answers);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const { playConfetti, stopBackground } = useAudio();

  useEffect(() => {
    stopBackground();

    const timeout = setTimeout(() => {
      void playConfetti();

      confetti({
        particleCount: 180,
        spread: 120,
        startVelocity: 55,
        origin: { x: 0.5, y: 0.6 },
        colors: [
          "#F9C46B",
          "#F5A623",
          "#E88725",
          "#D78E55",
          "#E8C9A8",
          "#FFF0E1",
        ],
        scalar: 1.4,
        gravity: 0.8,
        ticks: 250,
        zIndex: 100,
      });

      confetti({
        particleCount: 90,
        angle: 60,
        spread: 75,
        startVelocity: 50,
        origin: { x: 0, y: 0.65 },
        colors: ["#F9C46B", "#F5A623", "#D78E55", "#E88725"],
        scalar: 1.3,
        zIndex: 100,
      });

      confetti({
        particleCount: 90,
        angle: 120,
        spread: 75,
        startVelocity: 50,
        origin: { x: 1, y: 0.65 },
        colors: ["#F9C46B", "#F5A623", "#D78E55", "#E88725"],
        scalar: 1.3,
        zIndex: 100,
      });
    }, 800);

    return () => clearTimeout(timeout);
  }, [playConfetti, stopBackground]);

  return (
    <MainLayout className="animate-result-enter min-h-screen bg-[#FFF8EE] px-4 py-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 sm:gap-5">
        <div className="text-center">
          <div className="mb-2 flex items-center justify-center gap-1.5 sm:gap-2 text-[#D78E55]">
            <img
              src="/sparkles_result.png"
              className="w-5 sm:w-8"
              alt=""
            />

            <span className="whitespace-nowrap text-xs font-bold uppercase tracking-wider sm:text-sm">
              {t("result.badge")}
            </span>

            <img
              src="/sparkles_result.png"
              className="w-5 sm:w-8"
              alt=""
            />
          </div>

          <h1 className="font-display text-xl font-bold text-[#573B2C] sm:text-4xl">
            {t("result.title")}
          </h1>
        </div>

        {winningPastries.map((pastry) => (
          <section
            key={pastry.id}
            className="
              w-full overflow-hidden rounded-3xl
              border border-[#E8C9A8]
              bg-gradient-to-b from-[#FBE8CC] via-[#F7DFC0] to-[#F2D2AC]
              p-4 text-center shadow-sm
              sm:p-5
            "
          >
            <div className="relative mx-auto aspect-square w-full max-w-64 sm:max-w-96">
              <Image
                src={pastry.image}
                alt={pastry.name}
                fill
                sizes="(max-width: 640px) 80vw, 256px"
                className="object-contain"
                priority
              />
            </div>

            <span className="inline-block rounded-full px-3 py-1 text-sm font-bold text-[#B8753F] sm:px-4 sm:py-1.5 sm:text-base">
              {pastry.personality}
            </span>

            <h2 className="mt-3 whitespace-nowrap font-display text-2xl font-bold text-[#573B2C] sm:mt-4 sm:text-4xl">
              {pastry.name}
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#795B46] sm:mt-4 sm:text-base">
              {pastry.description}
            </p>

            <div className="mt-5 flex flex-nowrap justify-center gap-1.5 sm:mt-6 sm:gap-2">
              {pastry.traits.map((trait) => (
                <span
                  key={trait}
                  className="
                    whitespace-nowrap rounded-full
                    border border-[#E8C9A8] bg-[#FFF8EE]
                    px-2 py-1 text-[10px] font-medium text-[#795B46]
                    sm:px-3 sm:py-1.5 sm:text-sm
                  "
                >
                  #{trait}
                </span>
              ))}
            </div>
          </section>
        ))}

        <div className="flex flex-wrap justify-center gap-2">
          <QuizButton
            type="Button"
            label={t("result.restart")}
            onClick={onRestart}
            className="px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-base"
          />

          <QuizButton
            type="Button"
            label={t("result.download")}
            onClick={() => setIsCertificateOpen(true)}
            variant="caramel"
            className="px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-base"
          />

          <ExitButton
              
              />

        </div>

        {winningPastries[0] && (
          <CertificateDialog
            pastry={winningPastries[0]}
            open={isCertificateOpen}
            onClose={() => setIsCertificateOpen(false)}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default QuizResult;

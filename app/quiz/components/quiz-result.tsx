"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { RotateCcw, Download } from "lucide-react";

import type { QuizAnswer } from "../types/quiz";
import { useQuizResult } from "../hooks/use-quiz-result";
import QuizButton from "@/components/shared/quiz-button";
import { useState } from "react";
import CertificateDialog from "./certificate-dialog";
import { useEffect } from "react";
import confetti from "canvas-confetti";
import { useAudio } from "@/components/providers/audio-provider";
import MainLayout from "@/components/layout/MainLayout";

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
        origin: {
          x: 0.5,
          y: 0.6,
        },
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

      // Bal oldal
      confetti({
        particleCount: 90,
        angle: 60,
        spread: 75,
        startVelocity: 50,
        origin: {
          x: 0,
          y: 0.65,
        },
        colors: ["#F9C46B", "#F5A623", "#D78E55", "#E88725"],
        scalar: 1.3,
        zIndex: 100,
      });

      // Jobb oldal
      confetti({
        particleCount: 90,
        angle: 120,
        spread: 75,
        startVelocity: 50,
        origin: {
          x: 1,
          y: 0.65,
        },
        colors: ["#F9C46B", "#F5A623", "#D78E55", "#E88725"],
        scalar: 1.3,
        zIndex: 100,
      });
    }, 800);

    return () => clearTimeout(timeout);
  }, [playConfetti]);

  return (
    <MainLayout className="animate-result-enter min-h-screen bg-[#FFF8EE] px-4 py-10">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-5">
        <div className="text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-[#D78E55]">
            <img src="/sparkles_result.png" className="w-8" />
            <span className="text-sm font-bold uppercase tracking-wider">
              {t("result.badge")}
            </span>
            <img src="/sparkles_result.png" className="w-8" />
          </div>

          <h1 className="font-display text-3xl font-bold text-[#573B2C] sm:text-4xl">
            {t("result.title")}
          </h1>
        </div>

        {winningPastries.map((pastry) => (
          <section
            key={pastry.id}
            className="w-full overflow-hidden
    rounded-3xl
    border border-[#E8C9A8]
    bg-gradient-to-b
    from-[#FBE8CC]
    via-[#F7DFC0]
    to-[#F2D2AC]
    p-6 text-center
    shadow-sm sm:p-5"
          >
            <div className="relative mx-auto  aspect-square w-full max-w-80 sm:max-w-96">
              <Image
                src={pastry.image}
                alt={pastry.name}
                fill
                sizes="(max-width: 640px) 80vw, 256px"
                className="object-contain"
                priority
              />
            </div>

            <span className="inline-block rounded-full  px-4 py-1.5 text-md font-bold text-[#B8753F]">
              {pastry.personality}
            </span>

            <h2 className="mt-4 font-display text-4xl font-bold text-[#573B2C]">
              {pastry.name}
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#795B46]">
              {pastry.description}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {pastry.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full bg-[#FFF8EE] border border-[#E8C9A8] px-3 py-1.5 text-sm font-medium text-[#795B46]"
                >
                  #{trait}
                </span>
              ))}
            </div>
          </section>
        ))}
        <div className="flex gap-2">
          <QuizButton
            type="Button"
            label={t("result.restart")}
            onClick={onRestart}
          />

          <QuizButton
            type="Button"
            label={t("result.download")}
            onClick={() => setIsCertificateOpen(true)}
            variant="caramel"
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

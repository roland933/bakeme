"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import QuizButton from "../../../components/shared/quiz-button";
import { useAudio } from "@/components/providers/audio-provider";
import { useRouter } from "@/i18n/navigation";


export default function HeroSection() {
  const t = useTranslations("Landing");
  const router = useRouter();
  const { playBackground } = useAudio();

  const handleStartQuiz = () => {
    void playBackground();
    router.push("/quiz");
  };

  return (
    <section className="grid items-center gap-8 py-8 md:min-h-[490px] md:grid-cols-2 md:gap-12 md:py-8">
      <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <div className="mb-6 flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-bold tracking-widest text-amber-800">
          {t("badge")}
        </div>

        <h1 className="font-display max-w-xl text-5xl font-black leading-[1.1] tracking-tight text-[#68432F] sm:text-6xl lg:text-7xl">
          {t("title")}
        </h1>

        <p className="mt-7 max-w-md text-lg leading-relaxed text-[#947A65] mb-8">
          {t("description")}
        </p>

        <QuizButton
          type="Button"
          label={t("start")}
          icon={<img src="/icons/next-arrow.png" className="w-6"/>}
          onClick={handleStartQuiz}
        />

        <p className="mt-4 text-sm text-[#A58C77]">
          <p>{t("duration")}</p>
        </p>
      </div>

      <div className="relative flex items-center justify-center">
        <div className="absolute h-72 w-72 rounded-full bg-[#F0D8B9] blur-3xl sm:h-96 sm:w-96" />

        <div className="relative flex aspect-square w-full max-w-[500px] max-h-[350px]">
          <img
            src="/bakeme.png"
            className="rounded-[3rem] w-full shadow-xl shadow-amber-900/5 border border-[#E9D7C2]"
          />

          <div className="absolute -right-3 top-12 rounded-2xl bg-white px-3 py-2 text-sm font-bold text-[#68432F] shadow-md sm:-right-6">
            <div className="flex gap-1 justify-center items-center">
              <img src="/icons/heart.png" className="w-5 object-contain" />
              <span>{t("sweet")}?</span>
            </div>
          </div>

          <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#68432F] shadow-md sm:left-8">
            {t("motto")} !
          </div>
        </div>
      </div>
    </section>
  );
}

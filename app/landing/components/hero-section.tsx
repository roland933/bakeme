"use client";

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
        <div className="mb-6 flex items-center gap-2 rounded-full border border-[#E8C994] bg-[#FFF6E5] px-4 py-2 text-xs font-bold tracking-widest text-[#98602E]">
          {t("badge")}
        </div>

        <h1 className="font-display max-w-xl text-5xl font-black leading-[1.1] tracking-tight text-[#603B29] sm:text-6xl lg:text-7xl">
          {t("title")}
        </h1>

        <p className="mb-8 mt-7 max-w-md text-lg leading-relaxed text-[#806047]">
          {t("description")}
        </p>

        <QuizButton
          type="Button"
          label={t("start")}
          icon={<img src="/icons/next-arrow.png" alt="" className="w-6" />}
          onClick={handleStartQuiz}
        />

        <p className="mt-4 ml-3 text-sm font-medium text-[#947254]">
          {t("duration")}
        </p>
      </div>

      
      <div className="relative flex items-center justify-center">
        <div className="absolute h-72 w-72 rounded-full bg-[#F0D8B9] blur-3xl sm:h-96 sm:w-96" />

        <div className="relative flex aspect-square max-h-[350px] w-full max-w-[500px]">
          <img
            src="/bakeme.png"
            alt="BakeMe péksüti karakterek"
            className="w-full rounded-[3rem] border border-[#E9D7C2] object-cover shadow-xl shadow-amber-900/5"
          />

         
          <div className="absolute -right-3 top-12 rounded-2xl bg-[#FFFCF6] px-3 py-2 text-sm font-bold text-[#603B29] shadow-md sm:-right-6">
            <div className="flex items-center justify-center gap-1">
              <img
                src="/icons/heart.png"
                alt=""
                className="w-5 object-contain"
              />
              <span>{t("sweet")}?</span>
            </div>
          </div>

        
          <div className="absolute -bottom-4 left-4 rounded-2xl bg-[#FFFCF6] px-4 py-3 text-sm font-bold text-[#603B29] shadow-md sm:left-8">
            {t("motto")}!
          </div>
        </div>
      </div>
    </section>
  );
}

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
    <section
      className="
        grid items-center gap-8
        py-6 sm:gap-10 sm:py-8
        xl:min-h-[490px] xl:grid-cols-2 xl:gap-12 xl:py-8
      "
    >
   
      <div
        className="
         flex flex-col items-center text-center
         xl:items-start xl:text-left
        "
      >
        <div
          className="
            mb-4 sm:mb-5
            flex items-center gap-2
            rounded-full border border-[#E8C994]
            bg-[#FFF6E5]
            px-3 py-1.5 sm:px-4 sm:py-2
            text-[10px] sm:text-xs
            font-bold tracking-widest text-[#98602E]
          "
        >
          {t("badge")}
        </div>

        <h1
          className="
            font-display max-w-xl
            text-4xl font-black leading-[1.1] tracking-tight
            text-[#603B29]
            sm:text-5xl
            lg:text-6xl xl:text-7xl
          "
        >
          {t("title")}
        </h1>

        <p
          className="
            mb-6 mt-5 sm:mb-7 sm:mt-6
            max-w-md
            text-base leading-relaxed
            text-[#806047]
            sm:text-lg
          "
        >
          {t("description")}
        </p>

        <QuizButton
          type="Button"
          label={t("start")}
          className="sm:text-lg"
          icon={
            <img
              src="/icons/next-arrow.png"
              alt=""
              className="w-5 sm:w-6"
            />
          }
          onClick={handleStartQuiz}
        />

        <p className="mt-3 ml-2 text-xs font-medium text-[#947254] sm:text-sm">
          {t("duration")}
        </p>
      </div>

   
      <div
        className="
          relative mx-auto flex w-full max-w-[480px]
          items-center justify-center
          lg:max-w-[500px]
        "
      >
       
        <div
          className="
            absolute h-80 w-80 rounded-full
            bg-[#F0D8B9] blur-3xl
            sm:h-96 sm:w-96
          "
        />

        <div
          className="
            relative flex aspect-square w-full
            max-h-[400px]
            sm:max-h-[440px]
            lg:max-h-[350px]
          "
        >
          <img
            src="/bakeme.png"
            alt="BakeMe pastry characters"
            className="
              w-full rounded-[2rem]
              border border-[#E9D7C2]
              object-cover
              shadow-xl shadow-amber-900/5
              sm:rounded-[2.5rem]
              lg:rounded-[3rem]
            "
          />

          
          <div
            className="
              absolute -right-2 top-8
              rounded-2xl 
              rounded-2xl bg-[#EBCBA5]/70
              backdrop-blur-[2px]
              px-2.5 py-1.5
              text-xs font-bold text-[#603B29]
              shadow-sm
                border border-[#D9B58D]
              sm:-right-3 sm:top-10 sm:px-3 sm:py-2 sm:text-sm
              lg:-right-6 lg:top-12
            "
          >
            <div className="flex items-center justify-center gap-1">
              <img
                src="/icons/heart.png"
                alt=""
                className="w-4 object-contain sm:w-5"
              />
              <span>{t("sweet")}?</span>
            </div>
          </div>

        
          <div
            className="
              absolute -bottom-3 left-3
              rounded-2xl bg-[#EBCBA5]/80
              backdrop-blur-[2px]
                border border-[#D9B58D]
              px-3 py-2
              text-xs font-bold text-[#603B29]
              shadow-sm
              sm:-bottom-4 sm:left-6 sm:px-4 sm:py-3 sm:text-sm
              lg:left-8
            "
          >
            {t("motto")}!
          </div>
        </div>
      </div>
    </section>
  );
}

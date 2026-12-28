"use client";

import QuizButton from "@/components/shared/quiz-button";
import { useQuiz } from "../hooks/use-quiz";
import { useQuizQuestions } from "../hooks/use-quiz-questions";
import CookieBadge from "./cookie-badge";
import QuizResult from "./quiz-result";
import { useTranslations } from "next-intl";
import { useAudio } from "@/components/providers/audio-provider";
import QuizDebugPanel from "./quiz-debug-panel";
import QuizProgress from "./quiz-progress";
import QuizHeader from "./quiz-header";
import MainLayout from "@/components/layout/MainLayout";
import { calculateQuizScores } from "../lib/calculate-quiz-scores";

const QuizContainer = () => {
  const t = useTranslations("Quiz");

  const {
    currentQuestionIndex,
    selectedAnswer,
    isCompleted,
    totalQuestions,
    canGoBack,
    canGoNext,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    answers,
    restartQuiz,
    isFinishing,
  } = useQuiz();

  const { questions } = useQuizQuestions();

  const currentQuestion = questions[currentQuestionIndex];

  const progress = isFinishing
    ? 100
    : (currentQuestionIndex / totalQuestions) * 100;

  const { isPlaying, playBackground, stopBackground } = useAudio();

  const toggleBackground = () => {
    if (isPlaying) {
      stopBackground();
    } else {
      void playBackground();
    }
  };

  const scores = calculateQuizScores(answers);


  if (isCompleted) {
    return <QuizResult answers={answers} onRestart={restartQuiz} />;
  }

  if (!currentQuestion) return null;

  return (
    <MainLayout>
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-3 sm:gap-5 sm:px-0">

        <QuizHeader isPlaying={isPlaying} onClick={toggleBackground} />

        <QuizProgress
          progress={progress}
          isFinishing={isFinishing}
        />

        <section
          className="
            rounded-3xl border border-[#E8C9A8]
            bg-gradient-to-b from-[#FBE8CC] via-[#F7DFC0] to-[#F2D2AC]
            p-4 shadow-sm
            sm:p-6
          "
        >
          <img
            src="/question.png"
            className="w-14 object-contain sm:w-20"
            alt=""
          />

          <span className="
            mb-3 inline-block rounded-full bg-[#FFF0E1]
            px-3 py-1 text-xs font-bold uppercase tracking-wide
            text-[#B8753F] sm:mb-4
          ">
            {t("headline.question")} {currentQuestionIndex + 1}
          </span>

          <h2 className="
            font-display text-xl font-semibold leading-snug
            text-[#573B2C]
            sm:text-3xl
          ">
            {currentQuestion.question}
          </h2>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:gap-3">
            {currentQuestion.answers.map((answer, index) => {
              const isSelected = selectedAnswer === answer.id;

              return (
                <button
                  key={answer.id}
                  type="button"
                  onClick={() => selectAnswer(answer.id)}
                  className={`
                    flex w-full items-center gap-3 rounded-xl
                    border p-3 text-left transition-all
                    hover:cursor-pointer
                    sm:gap-4 sm:p-4
                    ${
                      isSelected
                        ? "border-[#D78E55] bg-[#FFF0E1]/25"
                        : "border-[#EADCCB] bg-[#FFF0E1] hover:border-[#D78E55] hover:bg-[#FFFAF5]/50"
                    }
                  `}
                >
                  <CookieBadge>
                    {String.fromCharCode(65 + index)}
                  </CookieBadge>

                  <span className="text-sm leading-relaxed text-[#573B2C] sm:text-base">
                    {answer.text}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex items-center justify-center gap-2 pb-4 sm:pb-0">
          <QuizButton
            iconPosition="left"
            onClick={previousQuestion}
            disabled={!canGoBack}
            type="Button"
            icon={<img src="/icons/back-arrow.png" className="w-8" />}
          />

          <QuizButton
            onClick={nextQuestion}
            variant="caramel"
            icon={<img src="/icons/next-arrow.png" className="w-8" />}
            disabled={!canGoNext}
            type="Button"
          />
        </div>
      </div>

      {process.env.NEXT_PUBLIC_SHOW_QUIZ_DEBUG === "true" && (
        <QuizDebugPanel
          scores={scores}
          answers={answers}
          currentQuestionId={currentQuestion.id}
        />
      )}
    </MainLayout>
  );
};

export default QuizContainer;
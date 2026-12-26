"use client";

import QuizButton from "@/components/shared/quiz-button";
import { useQuiz } from "../hooks/use-quiz";
import { useQuizQuestions } from "../hooks/use-quiz-questions";
import CookieBadge from "./cookie-badge";
import QuizResult from "./quiz-result";
import { useTranslations } from "next-intl";
import { useAudio } from "@/components/providers/audio-provider";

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

 



  if (isCompleted) {
    return <QuizResult answers={answers} onRestart={restartQuiz} />;
  }



  if (!currentQuestion) return null;

  return (
    <main className="min-h-screen bg-[#FFF8EE] px-4 py-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
        <header className="flex items-center justify-center">
          <img src="/logo.png" className="w-50" />
        </header>

        <div className="mx-auto flex w-full max-w-[94%] items-center gap-3">
          <div className="relative mr-6 flex-1">
            {/* Progress track */}
            <div className="relative h-4 overflow-hidden rounded-full border border-[#D8A66F] bg-[#FFF8EE] p-[2px] shadow-[inset_0_1px_3px_rgba(105,65,35,0.12)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F9C46B] via-[#F5A623] to-[#E88725] transition-all duration-[2200ms] ease-out "
                style={{ width: `${progress}%` }}
              />
            </div>

            <img
              src="/progress.png"
              alt=""
              className={`absolute top-1/2 z-20 h-12 w-12 object-contain transition-all duration-[2200ms] ease-out ${
                isFinishing ? "snail-pulse" : ""
              }`}
              style={{
                left: `${progress}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>

          <span className="shrink-0 bg-gradient-to-b from-[#F5C477] via-[#D99545] to-[#A96832] bg-clip-text text-lg font-extrabold text-transparent">
            {Math.round(progress)} %
          </span>
        </div>

        <section className="rounded-3xl  border border-[#E8C9A8] bg-gradient-to-b from-[#FFFCF6] to-[#F8E8D4] p-6 shadow-sm sm:p-6">
          <img src="/question.png" className="object-contain w-20" />
          <span className="mb-4 inline-block rounded-full bg-[#FFF0E1] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#B8753F]">
            {t("headline.question")} {currentQuestionIndex + 1}
          </span>

          <h2 className="font-display text-2xl font-semibold leading-snug text-[#573B2C] sm:text-3xl">
            {currentQuestion.question}
          </h2>

          <div className="mt-8 flex flex-col gap-3">
            {currentQuestion.answers.map((answer, index) => {
              const isSelected = selectedAnswer === answer.id;

              return (
                <button
                  key={answer.id}
                  type="button"
                  onClick={() => selectAnswer(answer.id)}
                  className={`hover:cursor-pointer flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-[#D78E55] bg-[#FFF0E1]"
                      : "border-[#EADCCB] bg-[#FFFCF6] hover:border-[#D78E55] hover:bg-[#FFFAF5]"
                  }`}
                >
                  <CookieBadge>{String.fromCharCode(65 + index)}</CookieBadge>

                  <span className="text-sm leading-relaxed text-[#573B2C] sm:text-base">
                    {answer.text}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex items-center justify-center gap-2">
          <QuizButton
            onClick={previousQuestion}
            disabled={!canGoBack}
            label={t("navigation.back")}
            type="Button"
          />

          <QuizButton
            onClick={nextQuestion}
            variant="caramel"
            disabled={!canGoNext}
            label={t("navigation.next")}
            type="Button"
          />
        </div>
      </div>
    </main>
  );
};

export default QuizContainer;

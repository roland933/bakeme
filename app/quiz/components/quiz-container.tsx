"use client";

import { useQuiz } from "../hooks/use-quiz";
import { useQuizQuestions } from "../hooks/use-quiz-questions";

const QuizContainer = () => {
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
    answers
  } = useQuiz();

  const { questions } = useQuizQuestions();

  const currentQuestion = questions[currentQuestionIndex];

  const progress = (currentQuestionIndex / totalQuestions) * 100;

  if (isCompleted || !currentQuestion) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#FFF8EE] px-4 py-8">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <h1 className="font-display text-2xl font-bold text-[#573B2C]">
            BakeMe
          </h1>
        </header>

       
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-[#573B2C]">
            {currentQuestionIndex} / {totalQuestions}
            </span>

            <span className="text-[#92745F]">
              {Math.round(progress)}
              %
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-[#EADCCB]">
            <div
              className="h-full rounded-full bg-[#D78E55] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <span className="mb-4 inline-block rounded-full bg-[#FFF0E1] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#B8753F]">
            Question {currentQuestionIndex + 1}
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
                      : "border-[#EADCCB] bg-white hover:border-[#D78E55] hover:bg-[#FFFAF5]"
                  }`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                      isSelected
                        ? "bg-[#D78E55] text-white"
                        : "bg-[#F5EBDD] text-[#795B46]"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="text-sm leading-relaxed text-[#573B2C] sm:text-base">
                    {answer.text}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={previousQuestion}
            disabled={!canGoBack}
            className="rounded-xl px-5 py-3 text-sm font-semibold text-[#795B46] transition-colors hover:bg-[#F5EBDD] disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={nextQuestion}
            disabled={!canGoNext}
            className="flex items-center gap-2 rounded-xl bg-[#D78E55] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C77B43] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <span>→</span>
          </button>
        </div>
      </div>
    </main>
  );
};

export default QuizContainer;
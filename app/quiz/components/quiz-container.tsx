"use client";

import QuizButton from "@/components/shared/quiz-button";
import { useQuiz } from "../hooks/use-quiz";
import { useQuizQuestions } from "../hooks/use-quiz-questions";
import CookieBadge from "./cookie-badge";
import QuizResult from "./quiz-result";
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
    answers,
    restartQuiz
  } = useQuiz();

  const { questions } = useQuizQuestions();

  const currentQuestion = questions[currentQuestionIndex];

  const progress = (currentQuestionIndex / totalQuestions) * 100;

  if (isCompleted) {
  return (
    <QuizResult
      answers={answers}
      onRestart={restartQuiz}
    />
  );
}

if (!currentQuestion) return null;

  return (
    <main className="min-h-screen bg-[#FFF8EE] px-4 py-8">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
       
        <header className="flex items-center justify-center">
           <img src="/logo.png"  className="w-50"/>
        </header>

       
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-[#573B2C]">
            {currentQuestionIndex} / {totalQuestions}
            </span>

      
            <span className="text-[#644e3f] font-bold">
              {Math.round(progress)} %
            </span>
          </div>

         <div className="h-4 overflow-hidden rounded-full border border-[#E8C9A8] bg-[#FFF8EE] p-[2px] shadow-[inset_0_1px_3px_rgba(105,65,35,0.12)]">
              <div
                className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#F58B83] via-[#F46B79] to-[#E84D68] shadow-[0_1px_3px_rgba(180,65,65,0.25)] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              >
                {/* Fényes felső réteg */}
                <div className="absolute inset-x-1 top-[2px] h-[3px] rounded-full bg-white/40" />

                {/* Cukorkaszórás */}
                <div className="absolute inset-0">
                  <span className="absolute left-[12%] top-1/2 h-[5px] w-[3px] -translate-y-1/2 rotate-45 rounded-full bg-[#FFD66B]" />
                  <span className="absolute left-[38%] top-1/2 h-[5px] w-[3px] -translate-y-1/2 -rotate-45 rounded-full bg-[#F9B8D0]" />
                  <span className="absolute left-[65%] top-1/2 h-[5px] w-[3px] -translate-y-1/2 rotate-45 rounded-full bg-[#A8C9E8]" />
                  <span className="absolute left-[85%] top-1/2 h-[5px] w-[3px] -translate-y-1/2 -rotate-45 rounded-full bg-[#FFD66B]" />
                </div>
              </div>
            </div>
        </div>

       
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

                  <CookieBadge >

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

       
        <div className="flex items-center justify-between">
           <QuizButton
                      onClick={previousQuestion} 
                      disabled={!canGoBack} 
                      label="Back" 
                      type="Button" />
         


          <QuizButton onClick={nextQuestion} 
                      variant="raspberry" 
                      disabled={!canGoNext} 
                      label="Next" 
                      type="Button" />

        
        </div>
      </div>
    </main>
  );
};

export default QuizContainer;
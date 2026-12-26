
"use client";

import { useEffect, useState } from "react";

import { questions } from "../data/questions";
import type { QuizState } from "../types/quiz";

const INITIAL_STATE: QuizState = {
  currentQuestionIndex: 0,
  answers: [],
  isCompleted: false,
};

const FINISH_ANIMATION_DURATION = 3000
const FINISH_PROGRESS_DURATION = 2200;
const FINISH_RESULT_DELAY = 800;;

export const useQuiz = () => {
  const [state, setState] = useState<QuizState>(INITIAL_STATE);
  const [isFinishing, setIsFinishing] = useState(false);

  const currentQuestion = questions[state.currentQuestionIndex];

  const selectedAnswer =
    state.answers.find(
      (answer) => answer.questionId === currentQuestion?.id,
    )?.answerId ?? null;

  // Az utolsó kérdés befejező animációja
useEffect(() => {
  if (!isFinishing) return;

  const timeout = setTimeout(() => {
    setState((prev) => ({
      ...prev,
      isCompleted: true,
    }));

    setIsFinishing(false);
  }, FINISH_PROGRESS_DURATION + FINISH_RESULT_DELAY);

  return () => clearTimeout(timeout);
}, [isFinishing]);

  const selectAnswer = (answerId: string) => {
    if (isFinishing) return;

    setState((prev) => {
      const currentQuestion = questions[prev.currentQuestionIndex];

      if (!currentQuestion) return prev;

      const updatedAnswers = prev.answers.filter(
        (answer) => answer.questionId !== currentQuestion.id,
      );

      return {
        ...prev,
        answers: [
          ...updatedAnswers,
          {
            questionId: currentQuestion.id,
            answerId,
          },
        ],
      };
    });
  };

  const nextQuestion = () => {
    if (!selectedAnswer || isFinishing) return;

    if (state.currentQuestionIndex === questions.length - 1) {
      setIsFinishing(true);
      return;
    }

    setState((prev) => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex + 1,
    }));
  };

  const previousQuestion = () => {
    if (state.currentQuestionIndex === 0 || isFinishing) return;

    setState((prev) => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex - 1,
    }));
  };

  const restartQuiz = () => {
    setIsFinishing(false);
    setState(INITIAL_STATE);
  };

  return {
    currentQuestionIndex: state.currentQuestionIndex,
    currentQuestionId: currentQuestion?.id,
    selectedAnswer,
    answers: state.answers,
    isCompleted: state.isCompleted,
    isFinishing,
    totalQuestions: questions.length,
    canGoBack: state.currentQuestionIndex > 0 && !isFinishing,
    canGoNext: Boolean(selectedAnswer) && !isFinishing,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    restartQuiz,
  };
};

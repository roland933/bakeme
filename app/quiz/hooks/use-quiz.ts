"use client";

import { useState } from "react";

import { questions } from "../data/questions";
import type { QuizAnswer, QuizState } from "../types/quiz";

const INITIAL_STATE: QuizState = {
  currentQuestionIndex: 0,
  answers: [],
  isCompleted: false,
};

export const useQuiz = () => {
  const [state, setState] = useState<QuizState>(INITIAL_STATE);

  const currentQuestion = questions[state.currentQuestionIndex];

  const selectedAnswer =
    state.answers.find(
      (answer) => answer.questionId === currentQuestion?.id,
    )?.answerId ?? null;

  const selectAnswer = (answerId: string) => {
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
    if (!selectedAnswer) return;

    if (state.currentQuestionIndex === questions.length - 1) {
      setState((prev) => ({
        ...prev,
        isCompleted: true,
      }));

      return;
    }

    setState((prev) => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex + 1,
    }));
  };

  const previousQuestion = () => {
    if (state.currentQuestionIndex === 0) return;

    setState((prev) => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex - 1,
    }));
  };

  const restartQuiz = () => {
    setState(INITIAL_STATE);
  };

  return {
    currentQuestionIndex: state.currentQuestionIndex,
    currentQuestionId: currentQuestion?.id,
    selectedAnswer,
    answers: state.answers,
    isCompleted: state.isCompleted,
    totalQuestions: questions.length,
    canGoBack: state.currentQuestionIndex > 0,
    canGoNext: Boolean(selectedAnswer),
    selectAnswer,
    nextQuestion,
    previousQuestion,
    restartQuiz,
  };
};
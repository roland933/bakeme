import type { QuizAnswer } from "../types/quiz";
import type { PastryType } from "../types/pastry";
import type { QuizResult } from "../types/result";

import { calculateQuizScores } from "./calculate-quiz-scores";

export const getQuizResult = (answers: QuizAnswer[]): QuizResult => {
  const scores = calculateQuizScores(answers);

  const highestScore = Math.max(...Object.values(scores));

  const winningPastries = Object.entries(scores)
    .filter(([, score]) => score === highestScore)
    .map(([pastry]) => pastry as PastryType);

  return {
    scores,
    winningPastries,
  };
};
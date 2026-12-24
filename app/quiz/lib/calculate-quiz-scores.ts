import { questions } from "../data/questions";
import type { PastryType } from "../types/pastry";
import type { QuizAnswer } from "../types/quiz";
import type { QuizScores } from "../types/result";

const pastryTypes: PastryType[] = [
  "croissant",
  "kakaos_csiga",
  "pogacsa",
  "turos_taska",
  "almas_retes",
  "makos_retes",
  "sajtos_stangli",
  "lekvaros_bukta",
];

export const calculateQuizScores = (
  answers: QuizAnswer[],
): QuizScores => {
  const scores = Object.fromEntries(
    pastryTypes.map((pastry) => [pastry, 0]),
  ) as QuizScores;

  answers.forEach(({ questionId, answerId }) => {
    const question = questions.find(
      (item) => item.id === questionId,
    );

    const answer = question?.answers.find(
      (item) => item.id === answerId,
    );

    if (!answer) return;

    Object.entries(answer.scores).forEach(([pastry, points]) => {
      scores[pastry as PastryType] += points;
    });
  });

  return scores;
};
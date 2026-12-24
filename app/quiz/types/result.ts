import type { PastryType } from "./pastry";

export type QuizScores = Record<PastryType, number>;

export interface QuizResult {
  scores: QuizScores;
  winningPastries: PastryType[];
}
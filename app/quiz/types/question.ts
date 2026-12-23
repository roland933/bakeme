import type { PastryType } from "./pastry";

export interface AnswerOption {
  id: string;
  textKey: string;
  scores: Partial<Record<PastryType, number>>;
}

export interface QuizQuestion {
  id: string;
  questionKey: string;
  answers: AnswerOption[];
}

export interface TranslatedAnswerOption {
  id: string;
  text: string;
}

export interface TranslatedQuizQuestion {
  id: string;
  question: string;
  answers: TranslatedAnswerOption[];
}
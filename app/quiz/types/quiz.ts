import { PastryType } from "./pastry";


export interface AnswerOption {
  id: string;
  text: string;
  scores: Partial<Record<PastryType, number>>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  answers: AnswerOption[];
}

export interface QuizAnswer {
  questionId: string;
  answerId: string;
}
export interface QuizAnswer {
  questionId: string;
  answerId: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: QuizAnswer[];
  isCompleted: boolean;
}
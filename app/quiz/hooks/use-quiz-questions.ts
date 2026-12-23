import { useTranslations } from "next-intl";

import { questions } from "../data/questions";
import type {
  TranslatedQuizQuestion,
} from "../types/question";

export const useQuizQuestions = () => {
  const t = useTranslations("Quiz");

  const translatedQuestions: TranslatedQuizQuestion[] = questions.map(
    (question) => ({
      id: question.id,
      question: t(`${question.id}.question`),
      answers: question.answers.map((answer) => ({
        id: answer.id,
        text: t(`${question.id}.answers.${answer.id}`),
      })),
    }),
  );

  return {
    questions: translatedQuestions,
  };
};
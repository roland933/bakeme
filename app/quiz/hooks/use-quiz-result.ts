"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";

import { pastries } from "../data/pastries";
import { getQuizResult } from "../lib/get-quiz-result";
import type { QuizAnswer } from "../types/quiz";
import type { Pastry } from "../types/pastry";

export const useQuizResult = (answers: QuizAnswer[]) => {
  const t = useTranslations("Pastries");

  const result = useMemo(() => getQuizResult(answers), [answers]);

  const winningPastries: Pastry[] = result.winningPastries
    .map((id) => pastries.find((pastry) => pastry.id === id))
    .filter((pastry): pastry is Pastry => Boolean(pastry));

  const translatedPastries = winningPastries.map((pastry) => ({
    ...pastry,
    name: t(pastry.name),
    personality: t(pastry.personality),
    description: t(pastry.description),
    traits: pastry.traits.map((trait) => t(trait)),
  }));

  return {
    scores: result.scores,
    winningPastries: translatedPastries,
  };
};
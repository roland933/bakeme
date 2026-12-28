"use client";

import QuizContainer from "@/app/quiz/components/quiz-container";
import { useAudio } from "@/components/providers/audio-provider";

const QuizPage = () => {
  const { quizVisitId } = useAudio();

  return <QuizContainer key={quizVisitId} />;
};

export default QuizPage;
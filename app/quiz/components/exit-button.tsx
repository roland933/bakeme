
"use client";

import type { ReactNode } from "react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import QuizButton from "@/components/shared/quiz-button";

interface ExitButtonProps {
  icon?: ReactNode;
}

const ExitButton = ({ icon }: ExitButtonProps) => {
  const router = useRouter();
  const t = useTranslations("Quiz");

  return (
    <QuizButton
      type="Button"
      label={t("exit")}
      icon={icon}
      onClick={() => router.push("/")}
      variant="caramel"
    />
  );
};

export default ExitButton;

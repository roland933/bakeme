import { useTranslations } from "next-intl";
import { IdCard, Sparkles, Smile } from "lucide-react";
import { Feature } from "../types/feature";


export const useFeatures = () => {
  const t = useTranslations("Features");

  const features: Feature[] = [
    {
      icon: Smile,
      title: t("questions"),
      description: t("questionsDescription"),
    },
    {
      icon: Sparkles,
      title: t("result"),
      description: t("resultDescription"),
    },
    {
      icon: IdCard,
      title: t("certificate"),
      description: t("certificateDescription"),
    },
  ];

  return { features };
};
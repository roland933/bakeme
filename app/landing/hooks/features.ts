import { useTranslations } from "next-intl";
import { IdCard, Sparkles, Smile } from "lucide-react";
import { Feature } from "../types/feature";


export const useFeatures = () => {
  const t = useTranslations("Features");

  const features: Feature[] = [
    {
      icon: Smile,
      imageSrc:"/icons/fun.png",
      title: t("questions"),
      description: t("questionsDescription"),
    },
    {
      icon: Sparkles,
      imageSrc:"/icons/spark2.png",
      title: t("result"),
      description: t("resultDescription"),
    },
    {
      icon: IdCard,
      imageSrc:"/icons/id-card.png",
      title: t("certificate"),
      description: t("certificateDescription"),
    },
  ];

  return { features };
};
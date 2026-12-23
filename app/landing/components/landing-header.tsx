import Link from "next/link";
import { Croissant } from "lucide-react";
import { useTranslations } from "next-intl";

import LanguageSwitcher from "./language-switcher";

export default function LandingHeader() {
  const t = useTranslations("Landing");

  return (
    <header className="flex items-center justify-between py-4">
      <Link href="/" className="flex items-center gap-2">
        <Croissant className="size-7 text-amber-700" />

        <span className="font-display text-2xl font-bold tracking-tight text-[#68432F]">
          BakeMe<span className="text-amber-500">.</span>
        </span>
      </Link>

      <div className="flex items-center gap-4">
        <span className="hidden text-sm text-[#947A65] sm:block">
          {t("tagline")}
        </span>

        <LanguageSwitcher />
      </div>
    </header>
  );
}

"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const languages = [
  { code: "hu", label: "HU", flag: "🇭🇺" },
  { code: "en", label: "EN", flag: "🇬🇧" },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="flex items-center rounded-full bg-[#F0E5D7] p-1">
      {languages.map((language) => {
        const isActive = locale === language.code;

        return (
          <button
            key={language.code}
            type="button"
            onClick={() =>
              handleLanguageChange(language.code)
            }
            disabled={isPending}
            aria-label={
              language.code === "hu"
                ? "Magyar nyelv"
                : "English language"
            }
            aria-pressed={isActive}
            className={`hover:cursor-pointer flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition ${
              isActive
                ? "bg-white text-[#68432F] shadow-sm"
                : "text-[#947A65] hover:text-[#68432F]"
            } disabled:opacity-50`}
          >
            <span>{language.flag}</span>
            {language.label}
          </button>
        );
      })}
    </div>
  );
}

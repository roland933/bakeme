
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
    <div
      className="
        inline-flex items-center gap-0.5 sm:gap-1
        rounded-full
        border border-[#D8B184]
        bg-gradient-to-b from-[#F5E5CE] to-[#E8D0B2]
        p-0.5 sm:p-1
        shadow-[inset_0_1px_3px_rgba(105,65,35,0.12)]
      "
    >
      {languages.map((language) => {
        const isActive = locale === language.code;

        return (
          <button
            key={language.code}
            type="button"
            onClick={() => handleLanguageChange(language.code)}
            disabled={isPending}
            aria-label={
              language.code === "hu"
                ? "Magyar nyelv"
                : "English language"
            }
            aria-pressed={isActive}
            className={`
              flex items-center gap-1
              rounded-full
              px-2 py-1
              text-[11px] font-bold
              transition-all duration-200
              sm:gap-1.5 sm:px-3 sm:py-2 sm:text-sm
              hover:cursor-pointer

              ${
                isActive
                  ? `
                    border border-[#C58A43]
                    bg-gradient-to-b
                    from-[#F9D18B]
                    via-[#EBAE55]
                    to-[#D58A35]
                    text-[#704326]
                    shadow-[0_2px_0_#A96832,0_3px_5px_rgba(105,65,35,0.15)]
                  `
                  : `
                    border border-transparent
                    text-[#9A7655]
                    hover:bg-[#F9EBD8]
                    hover:text-[#704326]
                  `
              }

              disabled:cursor-not-allowed
              disabled:opacity-50
            `}
          >
            <span>{language.flag}</span>
            {language.label}
          </button>
        );
      })}
    </div>
  );
}

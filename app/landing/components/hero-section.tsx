
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";

export default function HeroSection() {

    const t = useTranslations("Landing");

  return (
  <section className="grid items-center gap-8 py-8 md:min-h-[490px] md:grid-cols-2 md:gap-12 md:py-8">
      <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <div className="mb-6 flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-bold tracking-widest text-amber-800">
          <Sparkles className="size-4" />
           {t("badge")}
        </div>

       <h1 className="font-display max-w-xl text-5xl font-black leading-[1.1] tracking-tight text-[#68432F] sm:text-6xl lg:text-7xl">
        {t("title")}
      </h1>

        <p className="mt-7 max-w-md text-lg leading-relaxed text-[#947A65]">
            {t("description")}
        
        </p>

        <Link
          href="/quiz"
          className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#E5A94F] px-8 py-4 font-bold text-[#56351F] shadow-lg shadow-amber-900/10 transition hover:-translate-y-1 hover:bg-[#D99A3D]"
        >
         {t("start")}
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>

        <p className="mt-4 text-sm text-[#A58C77]">
        <p>{t("duration")}</p>
        </p>
      </div>

      <div className="relative flex items-center justify-center">
        <div className="absolute h-72 w-72 rounded-full bg-[#F0D8B9] blur-3xl sm:h-96 sm:w-96" />

        <div className="relative flex aspect-square w-full max-w-[420px] items-center justify-center rounded-[3rem] border border-[#E9D7C2] bg-[#F3E6D5] shadow-xl shadow-amber-900/5">
          <div className="flex flex-col items-center gap-4 text-[#A78B72]">
            <div className="flex size-40 items-center justify-center rounded-full border-2 border-dashed border-[#C7AA8C] sm:size-52">
              <Sparkles className="size-16 opacity-50" />
            </div>
            <span className="text-xs font-bold tracking-widest">
              PASTRY CHARACTER
            </span>
            <span className="text-sm opacity-70">
              Illustration placeholder
            </span>
          </div>

          <div className="absolute -right-3 top-12 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#68432F] shadow-md sm:-right-6">
            Sweet?
          </div>

          <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#68432F] shadow-md sm:left-8">
            Let's find out!
          </div>
        </div>
      </div>
    </section>
  );
}

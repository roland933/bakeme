
import type { ReactNode } from "react";

interface QuizSectionProps {
  children: ReactNode;
  badge: string;
  title: string;
}

const QuizSection = ({
  children,
  badge,
  title,
}: QuizSectionProps) => {
  return (
    <section
      className="
        rounded-3xl border border-[#E8C9A8]
        bg-gradient-to-b from-[#FBE8CC] via-[#F7DFC0] to-[#F2D2AC]
        p-4 shadow-sm
        sm:p-6
      "
    >
      <img
        src="/question.png"
        className="w-14 object-contain sm:w-20"
        alt=""
      />

      <span
        className="
          mb-3 inline-block rounded-full bg-[#FFF0E1]
          px-3 py-1 text-xs font-bold uppercase tracking-wide
          text-[#B8753F] sm:mb-4
        "
      >
        {badge}
      </span>

      <h2
        className="
          font-display text-xl font-semibold leading-snug
          text-[#573B2C]
          sm:text-3xl
        "
      >
        {title}
      </h2>

      {children}
    </section>
  );
};

export default QuizSection;

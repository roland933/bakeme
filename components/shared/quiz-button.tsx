
import Link from "next/link";
import type { ReactNode } from "react";

export type QuizButtonType = "Link" | "Button";
export type QuizButtonVariant = "default" | "raspberry" | "caramel";
export type QuizButtonSize = "default" | "compact";


export interface QuizButtonProps {
  type: QuizButtonType;
  label?: string;
  iconPosition?: "left" | "right"
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: QuizButtonVariant;
  className?: string;
}

const QuizButton = ({
  type,
  label,
  icon,
  href,
  onClick,
  disabled = false,
  variant = "default",
  iconPosition="right",
  className = "",

}: QuizButtonProps) => {

const baseStyles =
  "hover:cursor-pointer relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.98] sm:px-5 sm:py-3 sm:text-md";
  const variants: Record<QuizButtonVariant, string> = {
    default:
      "border border-[#E8C9A8] bg-gradient-to-b from-[#FFFCF6] to-[#F8E8D4] text-[#80543A] shadow-[0_3px_0_#D9B58F,0_5px_10px_rgba(105,65,35,0.10)] hover:brightness-[0.98]",

    raspberry:
      "border border-[#D94F69] bg-gradient-to-b from-[#FF8C9B] via-[#F46B82] to-[#E94D6C] text-white shadow-[0_3px_0_#B83C57,0_5px_12px_rgba(190,65,85,0.20)] hover:brightness-105",

    caramel:
      "border border-[#C58A43] bg-gradient-to-b from-[#F9D18B] via-[#EBAE55] to-[#D58A35] text-[#704326] shadow-[0_3px_0_#A96832,0_5px_12px_rgba(140,85,35,0.20)] hover:brightness-105",
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  const content = (
    <>
      {variant === "raspberry" && (
        <>
          <span className="pointer-events-none absolute inset-x-2 top-[2px] h-[3px] rounded-full bg-white/40" />
          <span className="pointer-events-none absolute left-[15%] top-1.5 h-1 w-2 rotate-45 rounded-full bg-[#FFD66B]" />
          <span className="pointer-events-none absolute right-[18%] top-2 h-1 w-2 -rotate-45 rounded-full bg-[#F9C2D5]" />
        </>
      )}

      {icon && iconPosition =="left"  && <span className="relative z-10 flex items-center">{icon}</span>}

     {label && <span className="relative z-10">{label}</span>
} 
      {icon && iconPosition =="right"  && <span className="relative z-10 flex items-center">{icon}</span>}
    </>
  );

  if (type === "Link") {
    if (!href) return null;

    return (
      <Link
        href={href}
        className={`${styles} ${disabled ? "pointer-events-none opacity-40" : ""}`}
        aria-disabled={disabled}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${styles} disabled:cursor-not-allowed disabled:opacity-40`}
    >
      {content}
    </button>
  );
};

export default QuizButton;

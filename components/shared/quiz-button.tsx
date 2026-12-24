import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export type QuizButtonType = "Link" | "Button";

export interface QuizButtonProps {
  type: QuizButtonType;
  label: string;
  icon?: LucideIcon;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const QuizButton = ({
  type,
  label,
  icon: Icon,
  href,
  onClick,
  disabled = false,
  className = "",
}: QuizButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-colors";

  const styles = `${baseStyles} ${className}`;

  const content = (
    <>
      <span>{label}</span>
      {Icon && <Icon size={18} />}
    </>
  );

  if (type === "Link") {
    if (!href) return null;

    return (
      <Link href={href} className={styles}>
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
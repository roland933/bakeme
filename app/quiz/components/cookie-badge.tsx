import type { ReactNode } from "react";

interface CookieBadgeProps {
  children: ReactNode;
  size?: number;
  className?: string;
}

const CookieBadge = ({
  children,
  size = 50,
  className = "",
}: CookieBadgeProps) => {
  return (
    <span
      className={`cookie-badge ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="cookie-badge__inner r" style={{ fontSize: size * 0.3 }}>{children}</span>
    </span>
  );
};

export default CookieBadge;

import type { ReactNode } from "react";

interface CookieBadgeProps {
  children: ReactNode;
  size?: number;
  className?: string;
}

const CookieBadge = ({
  children,
  size = 45,
  className = "",
}: CookieBadgeProps) => {
  return (
    <span
      className={`cookie-badge ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="cookie-badge__inner r" style={{ fontSize: size * 0.4 }}>{children}</span>
    </span>
  );
};

export default CookieBadge;

import type { ReactNode, CSSProperties } from "react";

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
      style={{ "--cookie-size": `${size}px` } as CSSProperties}
    >
      <span className="cookie-badge__inner r">
        {children}
      </span>
    </span>
  );
};

export default CookieBadge;
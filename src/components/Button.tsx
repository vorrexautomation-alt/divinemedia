import { Link } from "react-router-dom";
import { cn } from "../utils/cn";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  to?: string;
  onClick?: () => void;
  variant?: "gold" | "ghost" | "outline-light" | "outline-dark";
  className?: string;
  type?: "button" | "submit";
};

export function Button({
  children,
  href,
  to,
  onClick,
  variant = "gold",
  className,
  type = "button",
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm tracking-wide transition-all duration-250 ease-out",
    variant === "gold" &&
      "bg-gold text-charcoal hover:bg-gold-dim hover:text-white",
    variant === "ghost" &&
      "bg-transparent text-inherit hover:text-gold",
    variant === "outline-light" &&
      "border border-white/20 text-white hover:border-gold hover:text-gold",
    variant === "outline-dark" &&
      "border border-charcoal/15 text-charcoal hover:border-gold-dim hover:text-gold-dim",
    className
  );

  if (to) {
    return (
      <Link to={to} className={styles} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={styles} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={styles} onClick={onClick}>
      {children}
    </button>
  );
}

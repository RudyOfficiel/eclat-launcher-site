import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

/** Style de carte partagé par les sections du site (verre sombre + liseré). */
export const cardStyles =
  "hairline rounded-[20px] border border-line bg-panel/80 shadow-[var(--shadow-panel)] backdrop-blur-xl";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-b from-[#ffca63] to-[#f5a524] text-accent-contrast shadow-[0_14px_40px_-16px_rgba(245,165,36,0.75)] hover:brightness-105 active:translate-y-px",
  secondary:
    "border border-line bg-panel text-text hover:border-line-strong hover:bg-panel-strong",
  ghost: "text-muted hover:bg-panel-strong/70 hover:text-text",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-6 text-[14.5px] sm:px-7",
};

export function buttonStyles(
  variant: ButtonVariant = "secondary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[transform,background-color,border-color,color,box-shadow,filter] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    variantClasses[variant],
    sizeClasses[size],
    variant === "ghost" && "font-medium",
    className,
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  variant = "secondary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={buttonStyles(variant, size, className)} {...props}>
      {children}
    </a>
  );
}

import type { HTMLAttributes, ReactNode } from "react";

export type OolaBadgeVariant =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface OolaBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: OolaBadgeVariant;
  children: ReactNode;
  size?: "sm" | "md";
}

export function OolaBadge({
  variant = "neutral",
  size = "md",
  children,
  className = "",
  ...props
}: OolaBadgeProps) {
  return (
    <span
      {...props}
      className={`oola-badge oola-badge--${variant} oola-badge--${size} ${className}`.trim()}
    >
      {children}
    </span>
  );
}

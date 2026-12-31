import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface OolaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: ReactNode;
}

export function OolaButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: OolaButtonProps) {
  return (
    <button
      type={type}
      className={`oola-button oola-button--${variant} oola-button--${size} ${className}`.trim()}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span className="oola-button__spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface OolaIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name is mandatory for icon-only buttons. */
  label: string;
  icon: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "primary" | "ghost" | "danger";
}

export function OolaIconButton({
  label,
  icon,
  size = "md",
  variant = "ghost",
  className = "",
  type = "button",
  ...props
}: OolaIconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`oola-icon-button oola-icon-button--${size} oola-icon-button--${variant} ${className}`.trim()}
      aria-label={label}
      title={props.title ?? label}
    >
      <span aria-hidden="true" className="oola-icon-button__icon">{icon}</span>
    </button>
  );
}

import { useId, type ReactNode } from "react";

export interface OolaTooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: "top" | "right" | "bottom" | "left";
  className?: string;
}

export function OolaTooltip({
  content,
  children,
  placement = "top",
  className = "",
}: OolaTooltipProps) {
  const id = useId();

  return (
    <span className={`oola-tooltip oola-tooltip--${placement} ${className}`.trim()}>
      <span className="oola-tooltip__trigger" aria-describedby={id}>
        {children}
      </span>
      <span className="oola-tooltip__content" id={id} role="tooltip">
        {content}
      </span>
    </span>
  );
}

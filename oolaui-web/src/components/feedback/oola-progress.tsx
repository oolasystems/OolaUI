import type { HTMLAttributes } from "react";

export interface OolaProgressProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: "default" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
}

export function OolaProgress({
  value,
  max = 100,
  label,
  showValue = false,
  variant = "default",
  size = "md",
  className = "",
  ...props
}: OolaProgressProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value) ? Math.min(Math.max(value, 0), safeMax) : 0;
  const percentage = (safeValue / safeMax) * 100;

  return (
    <div className={`oola-progress-wrap ${className}`.trim()} {...props}>
      {(label || showValue) && (
        <div className="oola-progress__meta">
          {label && <span className="oola-progress__label">{label}</span>}
          {showValue && (
            <span className="oola-progress__value">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div
        className={`oola-progress oola-progress--${variant} oola-progress--${size}`}
        role="progressbar"
        aria-label={label ?? "Progress"}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
      >
        <span className="oola-progress__bar" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

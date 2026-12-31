import type { ReactNode } from "react";

export interface OolaStatProps {
  label: ReactNode;
  value: ReactNode;
  supportingText?: ReactNode;
  icon?: ReactNode;
  trend?: ReactNode;
  trendDirection?: "up" | "down" | "neutral";
  className?: string;
}

export function OolaStat({
  label,
  value,
  supportingText,
  icon,
  trend,
  trendDirection = "neutral",
  className = "",
}: OolaStatProps) {
  return (
    <section className={`oola-stat ${className}`.trim()}>
      <div className="oola-stat__top">
        <span className="oola-stat__label">{label}</span>
        {icon != null && <span className="oola-stat__icon" aria-hidden="true">{icon}</span>}
      </div>
      <div className="oola-stat__value">{value}</div>
      {(supportingText != null || trend != null) && (
        <div className="oola-stat__footer">
          {supportingText != null && <span className="oola-stat__supporting">{supportingText}</span>}
          {trend != null && (
            <span className={`oola-stat__trend oola-stat__trend--${trendDirection}`}>{trend}</span>
          )}
        </div>
      )}
    </section>
  );
}

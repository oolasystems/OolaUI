import type { ReactNode } from "react";

export interface OolaDonutChartDatum {
  label: string;
  value: number;
  color?: string;
}

export interface OolaDonutChartProps {
  data: OolaDonutChartDatum[];
  title: string;
  description?: string;
  valueFormatter?: (value: number) => string;
  size?: number;
  thickness?: number;
  centerLabel?: ReactNode;
  className?: string;
  emptyMessage?: ReactNode;
}

const DEFAULT_COLORS = ["var(--primary)", "var(--success)", "var(--warning)", "var(--brand-teal)", "var(--danger)"];

export function OolaDonutChart({
  data,
  title,
  description,
  valueFormatter = (value) => String(value),
  size = 184,
  thickness = 18,
  centerLabel,
  className = "",
  emptyMessage = "No chart data available.",
}: OolaDonutChartProps) {
  const safeData = data.filter((item) => Number.isFinite(item.value) && item.value > 0);
  const total = safeData.reduce((sum, item) => sum + item.value, 0);
  if (total <= 0) {
    return <div className={`oola-chart oola-chart--empty ${className}`.trim()} role="status">{emptyMessage}</div>;
  }

  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <figure className={`oola-chart oola-donut-chart ${className}`.trim()}>
      <figcaption className="oola-chart__caption">
        <span className="oola-chart__title">{title}</span>
        {description && <span className="oola-chart__description">{description}</span>}
      </figcaption>
      <div className="oola-donut-chart__content">
        <div className="oola-donut-chart__graphic">
          <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${title}. ${safeData.map((item) => `${item.label}: ${valueFormatter(item.value)}`).join("; ")}.`}>
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--surface-secondary)" strokeWidth={thickness} />
            {safeData.map((item, index) => {
              const length = (item.value / total) * circumference;
              const currentOffset = safeData
                .slice(0, index)
                .reduce((sum, previous) => sum + (previous.value / total) * circumference, 0);
              return <circle key={`${item.label}-${index}`} cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={item.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]} strokeWidth={thickness} strokeDasharray={`${length} ${circumference - length}`} strokeDashoffset={-currentOffset} transform={`rotate(-90 ${size / 2} ${size / 2})`} />;
            })}
          </svg>
          {centerLabel !== undefined && <div className="oola-donut-chart__center">{centerLabel}</div>}
        </div>
        <ul className="oola-chart__legend">
          {safeData.map((item, index) => <li key={`${item.label}-${index}`}>
            <span className="oola-chart__legend-marker" style={{ background: item.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length] }} />
            <span className="oola-chart__legend-label">{item.label}</span>
            <strong>{valueFormatter(item.value)}</strong>
          </li>)}
        </ul>
      </div>
    </figure>
  );
}

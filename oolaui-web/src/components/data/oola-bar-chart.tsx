import type { ReactNode } from "react";

export interface OolaBarChartDatum {
  label: string;
  value: number;
  color?: string;
}

export interface OolaBarChartProps {
  data: OolaBarChartDatum[];
  title: string;
  description?: string;
  valueFormatter?: (value: number) => string;
  height?: number;
  className?: string;
  emptyMessage?: ReactNode;
}

export function OolaBarChart({
  data,
  title,
  description,
  valueFormatter = (value) => String(value),
  height = 240,
  className = "",
  emptyMessage = "No chart data available.",
}: OolaBarChartProps) {
  const safeData = data.filter((item) => Number.isFinite(item.value) && item.value >= 0);
  if (safeData.length === 0) {
    return <div className={`oola-chart oola-chart--empty ${className}`.trim()} role="status">{emptyMessage}</div>;
  }

  const width = 640;
  const padding = { top: 16, right: 18, bottom: 48, left: 42 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = Math.max(80, height - padding.top - padding.bottom);
  const max = Math.max(...safeData.map((item) => item.value), 1);
  const slot = plotWidth / safeData.length;
  const barWidth = Math.min(48, slot * 0.62);

  return (
    <figure className={`oola-chart oola-bar-chart ${className}`.trim()}>
      <figcaption className="oola-chart__caption">
        <span className="oola-chart__title">{title}</span>
        {description && <span className="oola-chart__description">{description}</span>}
      </figcaption>
      <div className="oola-chart__canvas">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${title}. ${safeData.map((item) => `${item.label}: ${valueFormatter(item.value)}`).join("; ")}.`}>
          {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
            const y = padding.top + plotHeight * fraction;
            return <g key={fraction}>
              <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} className="oola-chart__gridline" />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" className="oola-chart__axis-label">{valueFormatter(max * (1 - fraction))}</text>
            </g>;
          })}
          {safeData.map((item, index) => {
            const barHeight = (item.value / max) * plotHeight;
            const x = padding.left + slot * index + (slot - barWidth) / 2;
            const y = padding.top + plotHeight - barHeight;
            return <g key={`${item.label}-${index}`}>
              <rect x={x} y={y} width={barWidth} height={Math.max(0, barHeight)} rx="3" fill={item.color || "var(--primary)"} />
              <text x={x + barWidth / 2} y={height - 22} textAnchor="middle" className="oola-chart__axis-label">{item.label}</text>
            </g>;
          })}
        </svg>
      </div>
      <ul className="oola-chart__data-list">
        {safeData.map((item, index) => <li key={`${item.label}-${index}`}><span>{item.label}</span><strong>{valueFormatter(item.value)}</strong></li>)}
      </ul>
    </figure>
  );
}

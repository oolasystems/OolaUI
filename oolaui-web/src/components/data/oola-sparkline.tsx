export interface OolaSparklineProps {
  values: number[];
  label: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
  color?: string;
  showArea?: boolean;
  className?: string;
}

export function OolaSparkline({
  values,
  label,
  width = 120,
  height = 36,
  strokeWidth = 2,
  color = "var(--primary)",
  showArea = false,
  className = "",
}: OolaSparklineProps) {
  const points = values.filter(Number.isFinite);
  if (points.length === 0) return <span className={`oola-sparkline oola-sparkline--empty ${className}`.trim()} aria-label={`${label}: no data`}>—</span>;

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const coords = points.map((value, index) => {
    const x = points.length === 1 ? width / 2 : (index / (points.length - 1)) * width;
    const y = height - ((value - min) / range) * (height - strokeWidth * 2) - strokeWidth;
    return [x, y] as const;
  });
  const line = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `0,${height} ${line} ${width},${height}`;

  return (
    <svg className={`oola-sparkline ${className}`.trim()} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label}: ${points.map((value) => String(value)).join(", ")}`}>
      {showArea && <polygon points={area} fill={color} opacity=".12" />}
      <polyline points={line} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      {coords.length === 1 && <circle cx={coords[0][0]} cy={coords[0][1]} r={strokeWidth * 1.5} fill={color} />}
    </svg>
  );
}

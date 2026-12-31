import type { InputHTMLAttributes } from "react";

export interface OolaDateRangeValue {
  start: string;
  end: string;
}

export interface OolaDateRangeProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> {
  value: OolaDateRangeValue;
  onChange: (value: OolaDateRangeValue) => void;
  startLabel?: string;
  endLabel?: string;
  invalid?: boolean;
}

export function OolaDateRange({
  value,
  onChange,
  startLabel = "From",
  endLabel = "To",
  invalid = false,
  className = "",
  id,
  ...props
}: OolaDateRangeProps) {
  const startId = id ? `${id}-start` : undefined;
  const endId = id ? `${id}-end` : undefined;

  return (
    <div className={`oola-date-range ${className}`.trim()}>
      <label className="oola-date-range__field" htmlFor={startId}>
        <span className="oola-date-range__label">{startLabel}</span>
        <input
          {...props}
          id={startId}
          type="date"
          value={value.start}
          max={value.end || undefined}
          aria-invalid={invalid || undefined}
          className="oola-date-range__input"
          onChange={(event) => onChange({ ...value, start: event.currentTarget.value })}
        />
      </label>
      <label className="oola-date-range__field" htmlFor={endId}>
        <span className="oola-date-range__label">{endLabel}</span>
        <input
          {...props}
          id={endId}
          type="date"
          value={value.end}
          min={value.start || undefined}
          aria-invalid={invalid || undefined}
          className="oola-date-range__input"
          onChange={(event) => onChange({ ...value, end: event.currentTarget.value })}
        />
      </label>
    </div>
  );
}

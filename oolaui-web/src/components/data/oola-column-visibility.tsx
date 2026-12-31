import type { ReactNode } from "react";

export interface OolaColumnVisibilityItem {
  key: string;
  label: ReactNode;
  required?: boolean;
}

export interface OolaColumnVisibilityProps {
  columns: OolaColumnVisibilityItem[];
  visibleKeys: string[];
  onChange: (visibleKeys: string[]) => void;
  label?: string;
  className?: string;
}

export function OolaColumnVisibility({
  columns,
  visibleKeys,
  onChange,
  label = "Columns",
  className = "",
}: OolaColumnVisibilityProps) {
  const toggle = (key: string, checked: boolean) => {
    const next = checked
      ? [...visibleKeys, key]
      : visibleKeys.filter((item) => item !== key);
    onChange(columns.filter((column) => next.includes(column.key)).map((column) => column.key));
  };

  return (
    <details className={`oola-column-visibility ${className}`.trim()}>
      <summary>{label}</summary>
      <div className="oola-column-visibility__panel">
        {columns.map((column) => (
          <label key={column.key} className="oola-column-visibility__option">
            <input
              type="checkbox"
              checked={visibleKeys.includes(column.key)}
              disabled={column.required}
              onChange={(event) => toggle(column.key, event.currentTarget.checked)}
            />
            <span>{column.label}</span>
          </label>
        ))}
      </div>
    </details>
  );
}

import type { ReactNode } from "react";

export interface OolaSegmentedOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface OolaSegmentedControlProps {
  options: OolaSegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

export function OolaSegmentedControl({
  options,
  value,
  onChange,
  ariaLabel = "Choose an option",
  size = "md",
  className = "",
  disabled = false,
}: OolaSegmentedControlProps) {
  return (
    <div
      className={`oola-segmented-control oola-segmented-control--${size} ${className}`.trim()}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            className={`oola-segmented-control__option${selected ? " is-selected" : ""}`}
            aria-pressed={selected}
            disabled={disabled || option.disabled}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

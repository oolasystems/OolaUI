import {
  forwardRef,
  type ChangeEvent,
  type SelectHTMLAttributes,
} from "react";

export interface OolaMultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface OolaMultiSelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "value" | "onChange"> {
  options: OolaMultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  invalid?: boolean;
}

export const OolaMultiSelect = forwardRef<
  HTMLSelectElement,
  OolaMultiSelectProps
>(function OolaMultiSelect(
  { options, value, onChange, invalid = false, className = "", ...props },
  ref,
) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(Array.from(event.currentTarget.selectedOptions, (option) => option.value));
  };

  return (
    <select
      {...props}
      ref={ref}
      multiple
      value={value}
      onChange={handleChange}
      aria-invalid={invalid || props["aria-invalid"] || undefined}
      className={`oola-multi-select ${className}`.trim()}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  );
});

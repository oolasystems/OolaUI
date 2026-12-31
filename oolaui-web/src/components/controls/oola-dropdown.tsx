import { forwardRef, type SelectHTMLAttributes } from "react";

export interface OolaDropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface OolaDropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: OolaDropdownOption[];
  placeholder?: string;
  invalid?: boolean;
}

export const OolaDropdown = forwardRef<HTMLSelectElement, OolaDropdownProps>(
  function OolaDropdown(
    { options, placeholder, className = "", invalid = false, ...props },
    ref,
  ) {
    return (
      <select
        ref={ref}
        className={`oola-dropdown ${className}`.trim()}
        {...props}
        aria-invalid={invalid || props["aria-invalid"] || undefined}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    );
  },
);

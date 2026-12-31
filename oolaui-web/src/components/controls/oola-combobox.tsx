import { forwardRef, useId, type InputHTMLAttributes } from "react";

export interface OolaComboboxOption {
  value: string;
  label?: string;
  disabled?: boolean;
}

export interface OolaComboboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "list"> {
  options: OolaComboboxOption[];
  invalid?: boolean;
}

export const OolaCombobox = forwardRef<HTMLInputElement, OolaComboboxProps>(
  function OolaCombobox(
    { options, invalid = false, className = "", ...props },
    ref,
  ) {
    const generatedId = useId();
    const listId = `${props.id ?? generatedId}-options`;

    return (
      <>
        <input
          {...props}
          ref={ref}
          list={listId}
          aria-invalid={invalid || props["aria-invalid"] || undefined}
          className={`oola-combobox ${className}`.trim()}
        />
        <datalist id={listId}>
          {options.filter((option) => !option.disabled).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </datalist>
      </>
    );
  },
);

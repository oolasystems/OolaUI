import { forwardRef, type InputHTMLAttributes } from "react";
export interface OolaCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  invalid?: boolean;
}
export const OolaCheckbox = forwardRef<HTMLInputElement, OolaCheckboxProps>(
  function OolaCheckbox(
    { label, className = "", invalid = false, id, ...props },
    ref,
  ) {
    return (
      <label className={`oola-checkbox ${className}`.trim()}>
        {
          <input
            ref={ref}
            id={id}
            type="checkbox"
            className="oola-checkbox__control"
            aria-invalid={invalid || props["aria-invalid"] || undefined}
            {...props}
          />
        }
        {label && <span className="oola-checkbox__label">{label}</span>}
      </label>
    );
  },
);

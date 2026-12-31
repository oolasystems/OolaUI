import { forwardRef, type InputHTMLAttributes } from "react";
export interface OolaRadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  invalid?: boolean;
}
export const OolaRadio = forwardRef<HTMLInputElement, OolaRadioProps>(
  function OolaRadio(
    { label, className = "", invalid = false, id, ...props },
    ref,
  ) {
    return (
      <label className={`oola-radio ${className}`.trim()}>
        <input
          ref={ref}
          id={id}
          type="radio"
          className="oola-radio__control"
          aria-invalid={invalid || props["aria-invalid"] || undefined}
          {...props}
        />
        {label && <span className="oola-radio__label">{label}</span>}
      </label>
    );
  },
);

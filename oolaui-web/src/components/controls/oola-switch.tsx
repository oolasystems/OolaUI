import { forwardRef, type InputHTMLAttributes } from "react";
export interface OolaSwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
}
export const OolaSwitch = forwardRef<HTMLInputElement, OolaSwitchProps>(
  function OolaSwitch({ label, className = "", id, ...props }, ref) {
    return (
      <label className={`oola-switch ${className}`.trim()}>
        <input
          ref={ref}
          id={id}
          type="checkbox"
          role="switch"
          className="oola-switch__input"
          {...props}
        />
        <span className="oola-switch__track" aria-hidden="true" />
        {label && <span className="oola-switch__label">{label}</span>}
      </label>
    );
  },
);

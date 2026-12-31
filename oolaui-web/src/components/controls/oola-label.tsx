import type { LabelHTMLAttributes } from "react";

export interface OolaLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function OolaLabel({
  required,
  children,
  className = "",
  ...props
}: OolaLabelProps) {
  return (
    <label className={`oola-label ${className}`.trim()} {...props}>
      {children}
      {required && (
        <span className="oola-label__required" aria-hidden="true">
          {" "}
          *
        </span>
      )}
    </label>
  );
}

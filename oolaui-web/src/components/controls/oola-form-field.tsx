import type { ReactNode } from "react";
import { OolaLabel } from "./oola-label";

export interface OolaFormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function OolaFormField({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
  className = "",
}: OolaFormFieldProps) {
  const messageId = error
    ? `${htmlFor}-error`
    : hint
      ? `${htmlFor}-hint`
      : undefined;
  return (
    <div className={`oola-form-field ${className}`.trim()}>
      <OolaLabel htmlFor={htmlFor} required={required}>
        {label}
      </OolaLabel>
      {children}
      {error ? (
        <p className="oola-form-field__error" id={messageId} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="oola-form-field__hint" id={messageId}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

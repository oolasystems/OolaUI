import { useId, useState, type InputHTMLAttributes } from "react";
import { OolaIconButton } from "../actions/oola-icon-button";

export interface OolaPasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  invalid?: boolean;
  hint?: string;
  error?: string;
  revealLabel?: string;
  concealLabel?: string;
}

function EyeIcon({ crossed = false }: { crossed?: boolean }) {
  return crossed ? (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.8M6.2 6.3C3.5 8.1 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4.2-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function OolaPasswordInput({
  id,
  label,
  invalid = false,
  hint,
  error,
  revealLabel = "Show password",
  concealLabel = "Hide password",
  className = "",
  disabled,
  ...inputProps
}: OolaPasswordInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const [visible, setVisible] = useState(false);
  const accessibleToggleLabel = visible ? concealLabel : revealLabel;

  return (
    <div className={`oola-password-field ${className}`.trim()}>
      {label && <label className="oola-control-label" htmlFor={inputId}>{label}</label>}
      <div className="oola-password-field__control">
        <input
          {...inputProps}
          id={inputId}
          type={visible ? "text" : "password"}
          className="oola-input oola-password-field__input"
          disabled={disabled}
          aria-invalid={invalid || Boolean(error) || inputProps["aria-invalid"] || undefined}
          aria-describedby={error ? errorId : hint ? hintId : inputProps["aria-describedby"]}
        />
        <OolaIconButton
          className="oola-password-field__toggle"
          label={accessibleToggleLabel}
          icon={<EyeIcon crossed={visible} />}
          size="md"
          disabled={disabled}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        />
      </div>
      {error ? <p className="oola-control-error" id={errorId} role="alert">{error}</p>
        : hint ? <p className="oola-control-hint" id={hintId}>{hint}</p> : null}
    </div>
  );
}

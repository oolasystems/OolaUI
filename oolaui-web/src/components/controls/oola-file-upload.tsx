import { useId, useRef, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from "react";

export interface OolaFileUploadProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "children"> {
  label?: ReactNode;
  hint?: ReactNode;
  onFilesSelected?: (files: File[]) => void;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  buttonLabel?: string;
  error?: ReactNode;
}

export function OolaFileUpload({
  label = "Upload files",
  hint,
  onFilesSelected,
  onChange,
  buttonLabel = "Choose files",
  error,
  id,
  className = "",
  multiple = false,
  ...props
}: OolaFileUploadProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onFilesSelected?.(Array.from(event.currentTarget.files ?? []));
  };

  return (
    <div className={`oola-file-upload ${className}`.trim()}>
      <label className="oola-file-upload__label" htmlFor={inputId}>{label}</label>
      <input
        {...props}
        ref={inputRef}
        id={inputId}
        className="oola-file-upload__input"
        type="file"
        multiple={multiple}
        aria-invalid={Boolean(error)}
        aria-describedby={hint || error ? `${inputId}-help` : undefined}
        onChange={handleChange}
      />
      <button
        type="button"
        className="oola-file-upload__button"
        disabled={props.disabled}
        onClick={() => inputRef.current?.click()}
      >
        {buttonLabel}
      </button>
      {hint && !error && <p className="oola-file-upload__hint" id={`${inputId}-help`}>{hint}</p>}
      {error && <p className="oola-file-upload__error" id={`${inputId}-help`} role="alert">{error}</p>}
    </div>
  );
}

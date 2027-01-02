import { useId, useRef, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from "react";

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
  hint = "Choose a file from your device.",
  onFilesSelected,
  onChange,
  buttonLabel = "Browse files",
  error,
  id,
  className = "",
  multiple = false,
  ...props
}: OolaFileUploadProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    setSelectedFiles(files);
    onChange?.(event);
    onFilesSelected?.(files);
  };

  const fileSummary = selectedFiles.length === 0
    ? "No files selected"
    : selectedFiles.length === 1
      ? selectedFiles[0].name
      : `${selectedFiles.length} files selected`;

  return (
    <div className={`oola-file-upload ${className}`.trim()}>
      <label className="oola-file-upload__label" htmlFor={inputId}>{label}</label>
      <div className={`oola-file-upload__control${error ? " is-invalid" : ""}`}>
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
        <span className="oola-file-upload__filename" title={selectedFiles.map(file => file.name).join(", ")}>
          {fileSummary}
        </span>
        <button
          type="button"
          className="oola-file-upload__button"
          disabled={props.disabled}
          onClick={() => inputRef.current?.click()}
        >
          {buttonLabel}
        </button>
      </div>
      {hint && !error && <p className="oola-file-upload__hint" id={`${inputId}-help`}>{hint}</p>}
      {error && <p className="oola-file-upload__error" id={`${inputId}-help`} role="alert">{error}</p>}
      <span className="oola-file-upload__announcement" aria-live="polite">{fileSummary}</span>
    </div>
  );
}

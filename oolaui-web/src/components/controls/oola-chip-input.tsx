import { useId, useState, type KeyboardEvent } from "react";

export interface OolaChipInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  maxItems?: number;
  allowDuplicates?: boolean;
  className?: string;
}

export function OolaChipInput({
  value,
  onChange,
  placeholder = "Type and press Enter",
  label,
  disabled = false,
  maxItems,
  allowDuplicates = false,
  className = "",
}: OolaChipInputProps) {
  const [draft, setDraft] = useState("");
  const inputId = useId();

  const addDraft = () => {
    const next = draft.trim();
    if (!next || disabled) return;
    if (maxItems !== undefined && value.length >= maxItems) return;
    if (!allowDuplicates && value.some((item) => item.toLocaleLowerCase() === next.toLocaleLowerCase())) {
      setDraft("");
      return;
    }
    onChange([...value, next]);
    setDraft("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addDraft();
    } else if (event.key === "Backspace" && !draft && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className={`oola-chip-input ${className}`.trim()}>
      {label && <label className="oola-chip-input__label" htmlFor={inputId}>{label}</label>}
      <div className="oola-chip-input__field">
        {value.map((item, index) => (
          <span className="oola-chip-input__chip" key={`${item}-${index}`}>
            <span>{item}</span>
            <button
              type="button"
              className="oola-chip-input__remove"
              aria-label={`Remove ${item}`}
              disabled={disabled}
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
            >
              ×
            </button>
          </span>
        ))}
        <input
          id={inputId}
          className="oola-chip-input__input"
          value={draft}
          placeholder={placeholder}
          disabled={disabled || (maxItems !== undefined && value.length >= maxItems)}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addDraft}
        />
      </div>
    </div>
  );
}

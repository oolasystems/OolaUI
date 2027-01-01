import { useId, useRef, type ClipboardEvent, type KeyboardEvent } from "react";

export interface OolaOtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  label?: string;
  disabled?: boolean;
  invalid?: boolean;
  autoComplete?: string;
}

export function OolaOtpInput({
  value,
  onChange,
  length = 6,
  label = "Verification code",
  disabled = false,
  invalid = false,
  autoComplete = "one-time-code",
}: OolaOtpInputProps) {
  const generatedId = useId();
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  function update(index: number, raw: string) {
    const nextDigit = raw.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = nextDigit;
    onChange(next.join("").slice(0, length));
    if (nextDigit && index < length - 1) refs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !digits[index] && index > 0) refs.current[index - 1]?.focus();
    if (event.key === "ArrowLeft" && index > 0) { event.preventDefault(); refs.current[index - 1]?.focus(); }
    if (event.key === "ArrowRight" && index < length - 1) { event.preventDefault(); refs.current[index + 1]?.focus(); }
  }

  function handlePaste(event: ClipboardEvent<HTMLDivElement>) {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    event.preventDefault();
    onChange(pasted);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  }

  return (
    <div className="oola-otp" role="group" aria-label={label} onPaste={handlePaste}>
      {digits.map((digit, index) => (
        <input
          key={`${generatedId}-${index}`}
          ref={(element) => { refs.current[index] = element; }}
          className="oola-input oola-otp__digit"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          disabled={disabled}
          autoComplete={index === 0 ? autoComplete : "off"}
          aria-label={`${label}, digit ${index + 1} of ${length}`}
          aria-invalid={invalid || undefined}
          onChange={(event) => update(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
        />
      ))}
    </div>
  );
}

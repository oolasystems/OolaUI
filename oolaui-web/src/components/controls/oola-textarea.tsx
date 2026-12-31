import { forwardRef, type TextareaHTMLAttributes } from "react";

export interface OolaTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const OolaTextarea = forwardRef<HTMLTextAreaElement, OolaTextareaProps>(
  function OolaTextarea({ className = "", invalid = false, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={`oola-textarea ${className}`.trim()}
        {...props}
        aria-invalid={invalid || props["aria-invalid"] || undefined}
      />
    );
  },
);

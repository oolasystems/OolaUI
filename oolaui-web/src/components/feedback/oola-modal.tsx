import { useEffect, useId, type ReactNode } from "react";
import { createPortal } from "react-dom";

export interface OolaModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

export function OolaModal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className = "",
}: OolaModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && closeOnEscape) onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeOnEscape, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="oola-modal__overlay"
      onMouseDown={(event) => {
        if (closeOnOverlayClick && event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`oola-modal oola-modal--${size} ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title != null ? titleId : undefined}
        aria-describedby={description != null ? descriptionId : undefined}
      >
        {(title != null || description != null) && (
          <header className="oola-modal__header">
            <div className="oola-modal__heading">
              {title != null && <h2 id={titleId} className="oola-modal__title">{title}</h2>}
              {description != null && (
                <p id={descriptionId} className="oola-modal__description">{description}</p>
              )}
            </div>
            <button
              type="button"
              className="oola-modal__close"
              aria-label="Close dialog"
              onClick={onClose}
            >
              ×
            </button>
          </header>
        )}
        <div className="oola-modal__body">{children}</div>
        {footer != null && <footer className="oola-modal__footer">{footer}</footer>}
      </section>
    </div>,
    document.body,
  );
}

import { useEffect, useId, type ReactNode } from "react";
import { createPortal } from "react-dom";

export interface OolaDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  side?: "left" | "right";
  size?: "sm" | "md" | "lg";
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

export function OolaDrawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  side = "right",
  size = "md",
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className = "",
}: OolaDrawerProps) {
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
      className="oola-drawer__overlay"
      onMouseDown={(event) => {
        if (closeOnOverlayClick && event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`oola-drawer oola-drawer--${side} oola-drawer--${size} ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title != null ? titleId : undefined}
        aria-describedby={description != null ? descriptionId : undefined}
      >
        {(title != null || description != null) && (
          <header className="oola-drawer__header">
            <div className="oola-drawer__heading">
              {title != null && <h2 id={titleId} className="oola-drawer__title">{title}</h2>}
              {description != null && (
                <p id={descriptionId} className="oola-drawer__description">{description}</p>
              )}
            </div>
            <button
              type="button"
              className="oola-drawer__close"
              aria-label="Close panel"
              onClick={onClose}
            >
              ×
            </button>
          </header>
        )}
        <div className="oola-drawer__body">{children}</div>
        {footer != null && <footer className="oola-drawer__footer">{footer}</footer>}
      </section>
    </div>,
    document.body,
  );
}

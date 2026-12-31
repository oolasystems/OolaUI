import type { HTMLAttributes, ReactNode } from "react";

export type OolaAlertVariant = "info" | "success" | "warning" | "error";

export interface OolaAlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: OolaAlertVariant;
  title?: ReactNode;
  children: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export function OolaAlert({
  variant = "info",
  title,
  children,
  dismissible = false,
  onDismiss,
  className = "",
  role,
  ...props
}: OolaAlertProps) {
  const alertRole = role ?? (variant === "error" ? "alert" : "status");

  return (
    <div
      {...props}
      className={`oola-alert oola-alert--${variant} ${className}`.trim()}
      role={alertRole}
    >
      <div className="oola-alert__content">
        {title != null && <div className="oola-alert__title">{title}</div>}
        <div className="oola-alert__message">{children}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          className="oola-alert__dismiss"
          aria-label="Dismiss notification"
          onClick={onDismiss}
        >
          ×
        </button>
      )}
    </div>
  );
}

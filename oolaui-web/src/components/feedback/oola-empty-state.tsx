import type { ReactNode } from "react";

export interface OolaEmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function OolaEmptyState({
  title,
  description,
  icon,
  action,
  className = "",
}: OolaEmptyStateProps) {
  return (
    <div className={`oola-empty-state ${className}`.trim()}>
      {icon != null && <div className="oola-empty-state__icon" aria-hidden="true">{icon}</div>}
      <h3 className="oola-empty-state__title">{title}</h3>
      {description != null && (
        <p className="oola-empty-state__description">{description}</p>
      )}
      {action != null && <div className="oola-empty-state__action">{action}</div>}
    </div>
  );
}

import type { HTMLAttributes, ReactNode } from "react";

export interface OolaCardProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  children: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
}

export function OolaCard({
  children,
  title,
  description,
  actions,
  padding = "md",
  className = "",
  ...props
}: OolaCardProps) {
  const hasHeader = title != null || description != null || actions != null;

  return (
    <section
      {...props}
      className={`oola-card oola-card--padding-${padding} ${className}`.trim()}
    >
      {hasHeader && (
        <header className="oola-card__header">
          <div className="oola-card__heading">
            {title != null && <h2 className="oola-card__title">{title}</h2>}
            {description != null && (
              <div className="oola-card__description">{description}</div>
            )}
          </div>
          {actions != null && <div className="oola-card__actions">{actions}</div>}
        </header>
      )}
      <div className="oola-card__body">{children}</div>
    </section>
  );
}

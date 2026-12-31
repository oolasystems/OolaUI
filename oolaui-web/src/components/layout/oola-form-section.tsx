import type { HTMLAttributes, ReactNode } from "react";

export interface OolaFormSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  columns?: 1 | 2 | 3;
}

export function OolaFormSection({
  title,
  description,
  actions,
  children,
  columns = 1,
  className = "",
  ...props
}: OolaFormSectionProps) {
  return (
    <section
      {...props}
      className={`oola-form-section oola-form-section--columns-${columns} ${className}`.trim()}
    >
      {(title != null || description != null || actions != null) && (
        <header className="oola-form-section__header">
          <div className="oola-form-section__heading">
            {title != null && <h2 className="oola-form-section__title">{title}</h2>}
            {description != null && (
              <div className="oola-form-section__description">{description}</div>
            )}
          </div>
          {actions != null && <div className="oola-form-section__actions">{actions}</div>}
        </header>
      )}
      <div className="oola-form-section__content">{children}</div>
    </section>
  );
}

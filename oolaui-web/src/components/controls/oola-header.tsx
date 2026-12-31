import type { ReactNode } from "react";

export interface OolaHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function OolaHeader({
  title,
  description,
  actions,
  className = "",
}: OolaHeaderProps) {
  return (
    <header className={`oola-header ${className}`.trim()}>
      <div className="oola-header__content">
        <h1 className="oola-header__title">{title}</h1>
        {description && (
          <p className="oola-header__description">{description}</p>
        )}
      </div>
      {actions && <div className="oola-header__actions">{actions}</div>}
    </header>
  );
}

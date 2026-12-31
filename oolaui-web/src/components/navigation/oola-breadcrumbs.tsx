import type { ReactNode } from "react";

export interface OolaBreadcrumbItem {
  label: ReactNode;
  href?: string;
  current?: boolean;
}

export interface OolaBreadcrumbsProps {
  items: OolaBreadcrumbItem[];
  separator?: ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function OolaBreadcrumbs({
  items,
  separator = "/",
  ariaLabel = "Breadcrumb",
  className = "",
}: OolaBreadcrumbsProps) {
  return (
    <nav
      className={`oola-breadcrumbs ${className}`.trim()}
      aria-label={ariaLabel}
    >
      <ol className="oola-breadcrumbs__list">
        {items.map((item, index) => {
          const current = item.current ?? index === items.length - 1;
          return (
            <li className="oola-breadcrumbs__item" key={index}>
              {index > 0 && (
                <span className="oola-breadcrumbs__separator" aria-hidden="true">
                  {separator}
                </span>
              )}
              {item.href && !current ? (
                <a className="oola-breadcrumbs__link" href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span
                  className="oola-breadcrumbs__current"
                  aria-current={current ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

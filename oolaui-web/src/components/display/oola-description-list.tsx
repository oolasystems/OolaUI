import type { ReactNode } from "react";

export interface OolaDescriptionItem {
  label: ReactNode;
  value: ReactNode;
  id?: string;
}

export interface OolaDescriptionListProps {
  items: OolaDescriptionItem[];
  columns?: 1 | 2 | 3;
  className?: string;
}

export function OolaDescriptionList({
  items,
  columns = 2,
  className = "",
}: OolaDescriptionListProps) {
  return (
    <dl className={`oola-description-list oola-description-list--${columns} ${className}`.trim()}>
      {items.map((item, index) => (
        <div className="oola-description-list__item" key={item.id ?? index}>
          <dt className="oola-description-list__label">{item.label}</dt>
          <dd className="oola-description-list__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

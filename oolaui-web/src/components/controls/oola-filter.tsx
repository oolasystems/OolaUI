import type { ReactNode } from "react";
export interface OolaFilterProps {
  children: ReactNode;
  className?: string;
  label?: string;
}
export function OolaFilter({
  children,
  className = "",
  label = "Filters",
}: OolaFilterProps) {
  return (
    <section className={`oola-filter ${className}`.trim()} aria-label={label}>
      {children}
    </section>
  );
}

import type { HTMLAttributes, ReactNode } from "react";

export interface OolaVisuallyHiddenProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export function OolaVisuallyHidden({ children, className = "", ...props }: OolaVisuallyHiddenProps) {
  return <span {...props} className={`oola-visually-hidden ${className}`.trim()}>{children}</span>;
}

import type { AnchorHTMLAttributes, ReactNode } from "react";

export interface OolaSkipLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: ReactNode;
  target?: string;
}

export function OolaSkipLink({
  children = "Skip to main content",
  target = "#main-content",
  className = "",
  href,
  ...props
}: OolaSkipLinkProps) {
  return (
    <a {...props} href={href ?? target} className={`oola-skip-link ${className}`.trim()}>
      {children}
    </a>
  );
}

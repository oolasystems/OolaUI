import type { AnchorHTMLAttributes, ReactNode } from "react";

export interface OolaNavLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  children: ReactNode;
  active?: boolean;
  icon?: ReactNode;
  badge?: ReactNode;
  exact?: boolean;
}

export function OolaNavLink({
  children,
  active = false,
  icon,
  badge,
  className = "",
  "aria-current": ariaCurrent,
  ...props
}: OolaNavLinkProps) {
  return (
    <a
      {...props}
      className={`oola-nav-link${active ? " is-active" : ""}${className ? ` ${className}` : ""}`}
      aria-current={active ? (ariaCurrent ?? "page") : ariaCurrent}
    >
      {icon != null && <span className="oola-nav-link__icon" aria-hidden="true">{icon}</span>}
      <span className="oola-nav-link__label">{children}</span>
      {badge != null && <span className="oola-nav-link__badge">{badge}</span>}
    </a>
  );
}

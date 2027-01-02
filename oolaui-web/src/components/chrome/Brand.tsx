import { Link } from "react-router-dom";
import type { CSSProperties } from "react";
import mark from "../../assets/oola-mark.svg";

type BrandProps = {
  studio?: boolean;
  className?: string;
  /** Visual treatment; auto follows the active application appearance. */
  variant?: "auto" | "light" | "dark";
  /** Optional accessible brand tagline override. */
  tagline?: string;
  /** Mark dimensions in pixels. */
  size?: number;
};

/** Canonical responsive Oola brand lockup for public, auth and Studio screens. */
export function Brand({
  studio = false,
  className = "",
  variant = "auto",
  tagline,
  size = 42,
}: BrandProps) {
  return (
    <Link
      to={studio ? "/studio/projects" : "/"}
      className={`brand brand-variant-${variant}${studio ? " brand-studio" : ""}${className ? ` ${className}` : ""}`}
      aria-label={studio ? "Oola UI Studio home" : "Oola UI home"}
      style={{ "--brand-mark-size": `${size}px` } as CSSProperties}
    >
      <img src={mark} alt="" aria-hidden="true" />
      <span className="brand-copy">
        <strong>oola<span>ui</span></strong>
        <small>{tagline ?? (studio ? "STUDIO · DESIGN SYSTEM" : "BY OOLA SYSTEMS")}</small>
      </span>
    </Link>
  );
}

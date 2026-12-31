import type { ImgHTMLAttributes, ReactNode } from "react";

export interface OolaAvatarProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
  src?: string;
  alt?: string;
  name?: string;
  fallback?: ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  shape?: "circle" | "square";
}

function getInitials(name?: string) {
  if (!name?.trim()) return "";
  const parts = name.trim().split(/\\s+/);
  return parts.length === 1
    ? parts[0].slice(0, 2).toUpperCase()
    : `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function OolaAvatar({
  src,
  alt,
  name,
  fallback,
  size = "md",
  shape = "circle",
  className = "",
  ...props
}: OolaAvatarProps) {
  const label = alt ?? name ?? "User";
  return (
    <span
      className={`oola-avatar oola-avatar--${size} oola-avatar--${shape} ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      {src ? (
        <img {...props} src={src} alt="" className="oola-avatar__image" />
      ) : (
        <span className="oola-avatar__fallback" aria-hidden="true">
          {fallback ?? (getInitials(name) || "?")}
        </span>
      )}
    </span>
  );
}

import type { HTMLAttributes } from "react";

export interface OolaSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  variant?: "text" | "rect" | "circle";
  lines?: number;
}

export function OolaSkeleton({
  width,
  height,
  variant = "rect",
  lines = 1,
  className = "",
  style,
  ...props
}: OolaSkeletonProps) {
  const count = Math.max(1, Math.floor(lines));
  return (
    <div
      {...props}
      className={`oola-skeleton-group ${className}`.trim()}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className={`oola-skeleton oola-skeleton--${variant}`}
          style={{
            width: width ?? (variant === "text" && index < count - 1 ? "82%" : "100%"),
            height: height ?? (variant === "text" ? "0.9em" : variant === "circle" ? "40px" : "40px"),
            ...style,
          }}
        />
      ))}
    </div>
  );
}

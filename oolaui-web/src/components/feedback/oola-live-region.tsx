import type { HTMLAttributes, ReactNode } from "react";

export interface OolaLiveRegionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  politeness?: "polite" | "assertive" | "off";
  atomic?: boolean;
}

export function OolaLiveRegion({
  children,
  politeness = "polite",
  atomic = true,
  className = "",
  ...props
}: OolaLiveRegionProps) {
  return (
    <div
      {...props}
      className={`oola-live-region ${className}`.trim()}
      role={politeness === "assertive" ? "alert" : "status"}
      aria-live={politeness}
      aria-atomic={atomic}
    >
      {children}
    </div>
  );
}

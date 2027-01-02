import type { TemplateRegion } from "../../types";

interface TemplateLayoutPreviewProps {
  regions: readonly (TemplateRegion | string)[];
  className?: string;
  label?: string;
  size?: "card" | "large" | "compact";
}

/** One semantic, token-driven shell diagram shared by all template/shell pickers. */
export default function TemplateLayoutPreview({
  regions,
  className = "",
  label = "Application layout preview",
  size = "card",
}: TemplateLayoutPreviewProps) {
  const has = (region: TemplateRegion) => regions.includes(region);

  return (
    <div
      className={`oola-shell-preview oola-shell-preview--${size} ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      {has("header") && <div className="oola-shell-preview__header" />}
      <div className="oola-shell-preview__body">
        {has("left_sidebar") && <div className="oola-shell-preview__sidebar oola-shell-preview__sidebar--left" />}
        <div className="oola-shell-preview__content">
          <span className="oola-shell-preview__toolbar" />
          <span className="oola-shell-preview__panel" />
          <span className="oola-shell-preview__panel" />
        </div>
        {has("right_sidebar") && <div className="oola-shell-preview__sidebar oola-shell-preview__sidebar--right" />}
      </div>
      {has("footer") && <div className="oola-shell-preview__footer" />}
    </div>
  );
}

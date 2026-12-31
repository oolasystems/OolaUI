import type { ReactNode } from "react";

export interface OolaBulkAction {
  id: string;
  label: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  variant?: "default" | "danger";
}

export interface OolaBulkActionBarProps {
  selectedCount: number;
  actions: OolaBulkAction[];
  onClear?: () => void;
  selectionLabel?: string;
  className?: string;
}

export function OolaBulkActionBar({
  selectedCount,
  actions,
  onClear,
  selectionLabel = "selected",
  className = "",
}: OolaBulkActionBarProps) {
  if (selectedCount < 1) return null;

  return (
    <div className={`oola-bulk-action-bar ${className}`.trim()} role="region" aria-label="Bulk actions">
      <span className="oola-bulk-action-bar__count">{selectedCount} {selectionLabel}</span>
      <div className="oola-bulk-action-bar__actions">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            disabled={action.disabled}
            className={`oola-bulk-action-bar__button${action.variant === "danger" ? " oola-bulk-action-bar__button--danger" : ""}`}
            onClick={action.onClick}
          >
            {action.label}
          </button>
        ))}
        {onClear && (
          <button type="button" className="oola-bulk-action-bar__clear" onClick={onClear}>
            Clear selection
          </button>
        )}
      </div>
    </div>
  );
}

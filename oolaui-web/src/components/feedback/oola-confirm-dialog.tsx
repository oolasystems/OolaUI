import type { ReactNode } from "react";
import { OolaModal } from "./oola-modal";

export interface OolaConfirmDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: "primary" | "danger";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function OolaConfirmDialog({
  open,
  onCancel,
  onConfirm,
  title = "Confirm action",
  description,
  children,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmVariant = "primary",
  loading = false,
  disabled = false,
  className = "",
}: OolaConfirmDialogProps) {
  return (
    <OolaModal
      open={open}
      onClose={onCancel}
      title={title}
      description={description}
      size="sm"
      className={`oola-confirm-dialog ${className}`.trim()}
      footer={
        <>
          <button
            type="button"
            className="oola-confirm-dialog__cancel"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`oola-confirm-dialog__confirm oola-confirm-dialog__confirm--${confirmVariant}`}
            onClick={onConfirm}
            disabled={disabled || loading}
          >
            {loading ? "Please wait…" : confirmLabel}
          </button>
        </>
      }
    >
      {children}
    </OolaModal>
  );
}

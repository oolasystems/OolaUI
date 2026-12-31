import { useId, useState, type ReactNode } from "react";

export interface OolaMenuItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  onSelect?: () => void;
}

export interface OolaMenuProps {
  trigger: ReactNode;
  items: OolaMenuItem[];
  ariaLabel?: string;
  align?: "start" | "end";
  className?: string;
}

export function OolaMenu({
  trigger,
  items,
  ariaLabel = "Actions",
  align = "end",
  className = "",
}: OolaMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);

  const selectItem = (item: OolaMenuItem) => {
    if (item.disabled) return;
    item.onSelect?.();
    setOpen(false);
  };

  return (
    <div className={`oola-menu oola-menu--${align} ${className}`.trim()}>
      <button
        type="button"
        className="oola-menu__trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        {trigger}
      </button>
      {open && (
        <div className="oola-menu__items" id={id} role="menu" aria-label={ariaLabel}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              className={`oola-menu__item${item.destructive ? " is-destructive" : ""}`}
              disabled={item.disabled}
              onClick={() => selectItem(item)}
            >
              {item.icon != null && <span className="oola-menu__icon" aria-hidden="true">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

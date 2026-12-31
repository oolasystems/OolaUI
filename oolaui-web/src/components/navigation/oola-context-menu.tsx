import { useEffect, useState, type ReactNode } from "react";

export interface OolaContextMenuItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  onSelect: () => void;
}

export interface OolaContextMenuProps {
  items: OolaContextMenuItem[];
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function OolaContextMenu({
  items,
  children,
  ariaLabel = "Context menu",
  className = "",
}: OolaContextMenuProps) {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!position) return;
    const close = () => setPosition(null);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("scroll", close, true);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("scroll", close, true);
      document.removeEventListener("keydown", handleKey);
    };
  }, [position]);

  return (
    <div
      className={`oola-context-menu ${className}`.trim()}
      onContextMenu={(event) => {
        event.preventDefault();
        setPosition({
          x: Math.min(event.clientX, window.innerWidth - 200),
          y: Math.min(event.clientY, window.innerHeight - Math.min(items.length * 38 + 12, 280)),
        });
      }}
    >
      {children}
      {position && (
        <div
          className="oola-context-menu__panel"
          role="menu"
          aria-label={ariaLabel}
          style={{ left: Math.max(8, position.x), top: Math.max(8, position.y) }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          {items.map((item) => (
            <button
              type="button"
              role="menuitem"
              key={item.id}
              disabled={item.disabled}
              className={`oola-context-menu__item${item.destructive ? " is-destructive" : ""}`}
              onClick={() => {
                if (item.disabled) return;
                item.onSelect();
                setPosition(null);
              }}
            >
              {item.icon != null && <span aria-hidden="true">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

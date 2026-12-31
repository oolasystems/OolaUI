import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

export interface OolaCommandItem {
  id: string;
  label: string;
  description?: string;
  keywords?: string[];
  group?: string;
  icon?: ReactNode;
  disabled?: boolean;
  shortcut?: string;
  onSelect: () => void;
}

export interface OolaCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: OolaCommandItem[];
  placeholder?: string;
  emptyMessage?: ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function OolaCommandPalette({
  open,
  onClose,
  items,
  placeholder = "Search commands...",
  emptyMessage = "No matching commands",
  ariaLabel = "Command palette",
  className = "",
}: OolaCommandPaletteProps) {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, handleClose]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return items.filter((item) => !item.disabled);
    return items.filter(
      (item) =>
        !item.disabled &&
        [
          item.label,
          item.description ?? "",
          item.group ?? "",
          ...(item.keywords ?? []),
        ]
          .join(" ")
          .toLocaleLowerCase()
          .includes(term),
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const result = new Map<string, OolaCommandItem[]>();
    filtered.forEach((item) => {
      const group = item.group ?? "Commands";
      result.set(group, [...(result.get(group) ?? []), item]);
    });
    return Array.from(result.entries());
  }, [filtered]);

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "Enter"
    )
      return;
    const buttons = Array.from(
      event.currentTarget
        .closest(".oola-command-palette")
        ?.querySelectorAll<HTMLButtonElement>(".oola-command-palette__item") ??
        [],
    );
    const active = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      buttons[active]?.click();
      return;
    }
    event.preventDefault();
    const next =
      event.key === "ArrowDown"
        ? Math.min(active + 1, buttons.length - 1)
        : Math.max(active < 0 ? buttons.length - 1 : active - 1, 0);
    buttons[next]?.focus();
  };

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="oola-command-palette__overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <section
        className={`oola-command-palette ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <h2 className="oola-command-palette__sr-only" id={titleId}>
          {ariaLabel}
        </h2>
        <div className="oola-command-palette__search">
          <span aria-hidden="true">⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            aria-label={placeholder}
            className="oola-command-palette__input"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="oola-command-palette__results">
          {grouped.length === 0 ? (
            <p className="oola-command-palette__empty">{emptyMessage}</p>
          ) : (
            grouped.map(([group, groupItems]) => (
              <div className="oola-command-palette__group" key={group}>
                <div className="oola-command-palette__group-label">{group}</div>
                {groupItems.map((item) => (
                  <button
                    type="button"
                    className="oola-command-palette__item"
                    key={item.id}
                    onClick={() => {
                      item.onSelect();
                      handleClose();
                    }}
                  >
                    {item.icon != null && (
                      <span
                        className="oola-command-palette__icon"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                    )}
                    <span className="oola-command-palette__item-copy">
                      <span className="oola-command-palette__item-label">
                        {item.label}
                      </span>
                      {item.description && (
                        <span className="oola-command-palette__item-description">
                          {item.description}
                        </span>
                      )}
                    </span>
                    {item.shortcut && <kbd>{item.shortcut}</kbd>}
                  </button>
                ))}
              </div>
            ))
          )}
        </div>
      </section>
    </div>,
    document.body,
  );
}

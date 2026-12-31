import { useId, useState, type ReactNode } from "react";

export interface OolaAccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface OolaAccordionProps {
  items: OolaAccordionItem[];
  multiple?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  className?: string;
}

export function OolaAccordion({
  items,
  multiple = false,
  value,
  defaultValue,
  onChange,
  className = "",
}: OolaAccordionProps) {
  const id = useId();
  const [internalValue, setInternalValue] = useState<string | string[]>(
    defaultValue ?? (multiple ? [] : ""),
  );
  const selected = value ?? internalValue;
  const isOpen = (itemId: string) =>
    Array.isArray(selected) ? selected.includes(itemId) : selected === itemId;

  const toggle = (itemId: string) => {
    if (items.find((item) => item.id === itemId)?.disabled) return;
    let next: string | string[];
    if (multiple) {
      const current = Array.isArray(selected) ? selected : selected ? [selected] : [];
      next = current.includes(itemId)
        ? current.filter((entry) => entry !== itemId)
        : [...current, itemId];
    } else {
      next = selected === itemId ? "" : itemId;
    }
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <div className={`oola-accordion ${className}`.trim()}>
      {items.map((item) => {
        const open = isOpen(item.id);
        const triggerId = `${id}-trigger-${item.id}`;
        const panelId = `${id}-panel-${item.id}`;
        return (
          <section className={`oola-accordion__item${open ? " is-open" : ""}`} key={item.id}>
            <h3 className="oola-accordion__heading">
              <button
                id={triggerId}
                type="button"
                className="oola-accordion__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <span className="oola-accordion__icon" aria-hidden="true">
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            {open && (
              <div
                id={panelId}
                className="oola-accordion__panel"
                role="region"
                aria-labelledby={triggerId}
              >
                {item.content}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

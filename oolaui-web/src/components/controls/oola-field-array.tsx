import type { ReactNode } from "react";

export interface OolaFieldArrayProps<T> {
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  renderItem: (item: T, index: number, update: (value: T) => void) => ReactNode;
  getKey?: (item: T, index: number) => string | number;
  addLabel?: string;
  removeLabel?: string;
  minItems?: number;
  maxItems?: number;
  className?: string;
}

export function OolaFieldArray<T>({
  items,
  onChange,
  createItem,
  renderItem,
  getKey,
  addLabel = "Add item",
  removeLabel = "Remove",
  minItems = 0,
  maxItems,
  className = "",
}: OolaFieldArrayProps<T>) {
  const canRemove = items.length > minItems;
  const canAdd = maxItems === undefined || items.length < maxItems;

  return (
    <div className={`oola-field-array ${className}`.trim()}>
      <div className="oola-field-array__items">
        {items.map((item, index) => (
          <div className="oola-field-array__item" key={getKey?.(item, index) ?? index}>
            <div className="oola-field-array__body">
              {renderItem(item, index, (nextItem) => {
                const next = items.slice();
                next[index] = nextItem;
                onChange(next);
              })}
            </div>
            {canRemove && (
              <button
                type="button"
                className="oola-field-array__remove"
                onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
                aria-label={`${removeLabel} ${index + 1}`}
              >
                {removeLabel}
              </button>
            )}
          </div>
        ))}
      </div>
      {canAdd && (
        <button
          type="button"
          className="oola-field-array__add"
          onClick={() => onChange([...items, createItem()])}
        >
          + {addLabel}
        </button>
      )}
    </div>
  );
}

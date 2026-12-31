import { forwardRef, type InputHTMLAttributes } from "react";
export interface OolaSearchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  onClear?: () => void;
}
export const OolaSearch = forwardRef<HTMLInputElement, OolaSearchProps>(
  function OolaSearch(
    { className = "", onClear, value, defaultValue, ...props },
    ref,
  ) {
    const hasValue = String(value ?? defaultValue ?? "").length > 0;
    return (
      <div className={`oola-search ${className}`.trim()}>
        <input
          ref={ref}
          type="search"
          className="oola-search__input"
          value={value}
          defaultValue={defaultValue}
          {...props}
        />
        {onClear && hasValue && (
          <button
            type="button"
            className="oola-search__clear"
            aria-label="Clear search"
            onClick={onClear}
          >
            ×
          </button>
        )}
      </div>
    );
  },
);

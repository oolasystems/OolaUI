import { useId, useState, type ReactNode } from "react";

export interface OolaTabItem {
  id: string;
  label: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
}

export interface OolaTabsProps {
  tabs: OolaTabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
  variant?: "underline" | "boxed";
}

export function OolaTabs({
  tabs,
  value,
  defaultValue,
  onChange,
  ariaLabel = "Tabs",
  className = "",
  variant = "underline",
}: OolaTabsProps) {
  const generatedId = useId();
  const firstEnabled = tabs.find((tab) => !tab.disabled)?.id ?? "";
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled);
  const selectedValue = value ?? internalValue;
  const selectedTab =
    tabs.find((tab) => tab.id === selectedValue && !tab.disabled) ??
    tabs.find((tab) => !tab.disabled);

  const selectTab = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  return (
    <div className={`oola-tabs oola-tabs--${variant} ${className}`.trim()}>
      <div className="oola-tabs__list" role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab) => {
          const active = selectedTab?.id === tab.id;
          const tabId = `${generatedId}-tab-${tab.id}`;

          return (
            <button
              key={tab.id}
              id={tabId}
              type="button"
              role="tab"
              className={`oola-tabs__tab${active ? " is-active" : ""}`}
              aria-selected={active}
              aria-controls={tabs.some((item) => item.content !== undefined) ? `${generatedId}-panel` : undefined}
              tabIndex={active ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                event.preventDefault();
                const enabled = tabs.filter((item) => !item.disabled);
                const current = enabled.findIndex((item) => item.id === tab.id);
                if (current < 0 || enabled.length === 0) return;
                const direction = event.key === "ArrowRight" ? 1 : -1;
                const next = enabled[(current + direction + enabled.length) % enabled.length];
                if (next) selectTab(next.id);
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {selectedTab?.content !== undefined && (
        <div
          id={`${generatedId}-panel`}
          className="oola-tabs__panel"
          role="tabpanel"
          aria-labelledby={`${generatedId}-tab-${selectedTab.id}`}
          tabIndex={0}
        >
          {selectedTab.content}
        </div>
      )}
    </div>
  );
}

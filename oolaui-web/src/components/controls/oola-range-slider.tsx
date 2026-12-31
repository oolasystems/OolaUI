import { forwardRef, type InputHTMLAttributes } from "react";

export interface OolaRangeSliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  invalid?: boolean;
  valueLabel?: string;
}

export const OolaRangeSlider = forwardRef<HTMLInputElement, OolaRangeSliderProps>(
  function OolaRangeSlider(
    { invalid = false, valueLabel, className = "", ...props },
    ref,
  ) {
    return (
      <span className={`oola-range-slider ${className}`.trim()}>
        <input
          {...props}
          ref={ref}
          type="range"
          aria-invalid={invalid || props["aria-invalid"] || undefined}
          className="oola-range-slider__input"
        />
        {valueLabel !== undefined && (
          <output className="oola-range-slider__value">{valueLabel}</output>
        )}
      </span>
    );
  },
);

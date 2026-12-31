import type { ReactNode } from "react";

export interface OolaStepItem {
  id: string;
  label: ReactNode;
  description?: ReactNode;
  status?: "complete" | "current" | "upcoming" | "error";
}

export interface OolaStepperProps {
  steps: OolaStepItem[];
  activeStep?: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function OolaStepper({
  steps,
  activeStep = 0,
  orientation = "horizontal",
  className = "",
}: OolaStepperProps) {
  return (
    <ol className={`oola-stepper oola-stepper--${orientation} ${className}`.trim()}>
      {steps.map((step, index) => {
        const status =
          step.status ??
          (index < activeStep
            ? "complete"
            : index === activeStep
              ? "current"
              : "upcoming");

        return (
          <li
            key={step.id}
            className={`oola-stepper__item oola-stepper__item--${status}`}
            aria-current={status === "current" ? "step" : undefined}
          >
            <span className="oola-stepper__marker" aria-hidden="true">
              {status === "complete" ? "✓" : status === "error" ? "!" : index + 1}
            </span>
            <span className="oola-stepper__text">
              <span className="oola-stepper__label">{step.label}</span>
              {step.description != null && (
                <span className="oola-stepper__description">{step.description}</span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

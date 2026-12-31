import type { ReactNode } from "react";

export interface OolaValidationIssue {
  id: string;
  message: string;
  field?: string;
}

export interface OolaValidationSummaryProps {
  issues: OolaValidationIssue[];
  title?: ReactNode;
  className?: string;
  onFieldClick?: (field: string) => void;
}

export function OolaValidationSummary({
  issues,
  title = "Please correct the following issues",
  className = "",
  onFieldClick,
}: OolaValidationSummaryProps) {
  if (issues.length === 0) return null;

  return (
    <section
      className={`oola-validation-summary ${className}`.trim()}
      role="alert"
      aria-labelledby="oola-validation-summary-title"
      tabIndex={-1}
    >
      <h2 className="oola-validation-summary__title" id="oola-validation-summary-title">
        {title}
      </h2>
      <ul className="oola-validation-summary__list">
        {issues.map((issue) => (
          <li key={issue.id}>
            {issue.field && onFieldClick ? (
              <button
                type="button"
                className="oola-validation-summary__link"
                onClick={() => onFieldClick(issue.field!)}
              >
                {issue.message}
              </button>
            ) : (
              issue.message
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

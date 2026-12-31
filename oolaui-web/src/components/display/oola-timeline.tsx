import type { ReactNode } from "react";

export interface OolaTimelineItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  timestamp?: ReactNode;
  status?: "complete" | "current" | "upcoming" | "error";
}

export interface OolaTimelineProps {
  items: OolaTimelineItem[];
  className?: string;
}

export function OolaTimeline({ items, className = "" }: OolaTimelineProps) {
  return (
    <ol className={`oola-timeline ${className}`.trim()}>
      {items.map((item) => (
        <li
          key={item.id}
          className={`oola-timeline__item oola-timeline__item--${item.status ?? "complete"}`}
        >
          <span className="oola-timeline__marker" aria-hidden="true" />
          <div className="oola-timeline__content">
            <div className="oola-timeline__heading">
              <span className="oola-timeline__title">{item.title}</span>
              {item.timestamp != null && (
                <time className="oola-timeline__timestamp">{item.timestamp}</time>
              )}
            </div>
            {item.description != null && (
              <div className="oola-timeline__description">{item.description}</div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

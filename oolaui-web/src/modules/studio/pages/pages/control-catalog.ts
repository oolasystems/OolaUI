export type ControlType =
  | "container"
  | "row"
  | "column"
  | "spacer"
  | "grid"
  | "stack"
  | "section"
  | "heading"
  | "text"
  | "button"
  | "card"
  | "image"
  | "divider"
  | "hero"
  | "input"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "switch"
  | "table"
  | "list"
  | "stat"
  | "chart"
  | "badge"
  | "avatar"
  | "navbar"
  | "tabs"
  | "video"
  | "alert"
  | "progress";

export interface ToolDefinition {
  type: ControlType;
  label: string;
  icon: string;
  group: string;
  hint: string;
}

export const CONTROL_GROUPS = ["Layout", "Basic", "Inputs", "Navigation", "Data", "Media", "Feedback"] as const;

export const CONTROL_CATALOG: ToolDefinition[] = [
  { type: "container", label: "Container", icon: "▣", group: "Layout", hint: "Content container" },
  { type: "row", label: "Row", icon: "▤", group: "Layout", hint: "Horizontal layout" },
  { type: "column", label: "Column", icon: "▥", group: "Layout", hint: "Vertical layout" },
  { type: "spacer", label: "Spacer", icon: "↕", group: "Layout", hint: "Flexible spacing" },
  { type: "grid", label: "Grid", icon: "▦", group: "Layout", hint: "Responsive grid layout" },
  { type: "stack", label: "Stack", icon: "▤", group: "Layout", hint: "Layered vertical layout" },
  { type: "section", label: "Section", icon: "▱", group: "Layout", hint: "Full-width page section" },
  { type: "heading", label: "Heading", icon: "Tᴛ", group: "Basic", hint: "Heading text" },
  { type: "text", label: "Text", icon: "T", group: "Basic", hint: "Text paragraph" },
  { type: "button", label: "Button", icon: "▭", group: "Basic", hint: "Action button" },
  { type: "card", label: "Card", icon: "▱", group: "Basic", hint: "Content card" },
  { type: "image", label: "Image", icon: "▧", group: "Basic", hint: "Image placeholder" },
  { type: "divider", label: "Divider", icon: "―", group: "Basic", hint: "Horizontal separator" },
  { type: "hero", label: "Hero section", icon: "✦", group: "Basic", hint: "Headline and call to action" },
  { type: "input", label: "Text field", icon: "▤", group: "Inputs", hint: "Single-line input" },
  { type: "textarea", label: "Text area", icon: "▥", group: "Inputs", hint: "Multi-line input" },
  { type: "select", label: "Dropdown", icon: "▾", group: "Inputs", hint: "Selection field" },
  { type: "checkbox", label: "Checkbox", icon: "☑", group: "Inputs", hint: "Boolean option" },
  { type: "radio", label: "Radio", icon: "◉", group: "Inputs", hint: "Single choice" },
  { type: "switch", label: "Switch", icon: "◉", group: "Inputs", hint: "Toggle option" },
  { type: "table", label: "Table", icon: "▦", group: "Data", hint: "Tabular data" },
  { type: "list", label: "List", icon: "☷", group: "Data", hint: "Repeating list" },
  { type: "stat", label: "Statistic", icon: "↗", group: "Data", hint: "KPI or metric card" },
  { type: "chart", label: "Chart", icon: "▥", group: "Data", hint: "Chart placeholder" },
  { type: "badge", label: "Badge", icon: "⬟", group: "Data", hint: "Status label" },
  { type: "avatar", label: "Avatar", icon: "◉", group: "Data", hint: "User image placeholder" },
  { type: "navbar", label: "Navigation", icon: "☰", group: "Navigation", hint: "Navigation bar" },
  { type: "tabs", label: "Tabs", icon: "▤", group: "Navigation", hint: "Tabbed navigation" },
  { type: "video", label: "Video", icon: "▶", group: "Media", hint: "Video embed placeholder" },
  { type: "alert", label: "Alert", icon: "ⓘ", group: "Feedback", hint: "Message or notice" },
  { type: "progress", label: "Progress", icon: "▰", group: "Feedback", hint: "Progress indicator" },
];

export const getControlDefinition = (type: string) => CONTROL_CATALOG.find((item) => item.type === type);

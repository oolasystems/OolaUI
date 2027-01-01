import type { ComponentType } from "react";

export type OolaComponentOrigin = "platform" | "project" | "imported";

export interface OolaComponentPropertyDefinition {
  name: string;
  label: string;
  type: "string" | "number" | "boolean" | "select" | "color" | "json";
  required?: boolean;
  defaultValue?: unknown;
  options?: Array<{ label: string; value: string | number }>;
}

export interface OolaComponentDefinition {
  id: string;
  name: string;
  family: string;
  version: string;
  origin: OolaComponentOrigin;
  description?: string;
  propsSchema: OolaComponentPropertyDefinition[];
  renderer: ComponentType<Record<string, unknown>>;
}

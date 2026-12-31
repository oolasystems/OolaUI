import { OolaInput, type OolaInputProps } from "./oola-input";

export type OolaDateProps = Omit<OolaInputProps, "type">;

export function OolaDate(props: OolaDateProps) {
  return (
    <OolaInput
      type="date"
      {...props}
      className={`oola-date ${props.className ?? ""}`.trim()}
    />
  );
}

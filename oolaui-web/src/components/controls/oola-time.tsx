import { OolaInput, type OolaInputProps } from "./oola-input";

export interface OolaTimeProps extends Omit<OolaInputProps, "type" | "step"> {
  intervalMinutes?: 1 | 5 | 10 | 15 | 20 | 30 | 60;
}

export function OolaTime({ intervalMinutes = 15, ...props }: OolaTimeProps) {
  return (
    <OolaInput
      type="time"
      step={intervalMinutes * 60}
      {...props}
      className={`oola-time ${props.className ?? ""}`.trim()}
    />
  );
}

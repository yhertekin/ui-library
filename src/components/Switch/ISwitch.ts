export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  label?: string;
  helperText?: string;
  size?: SwitchSize;
  labelPosition?: "left" | "right";
}

export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: CheckboxSize;
  indeterminate?: boolean;
}

export interface CheckboxGroupProps {
  label?: string;
  helperText?: string;
  error?: string;
  direction?: "horizontal" | "vertical";
  children: React.ReactNode;
  className?: string;
}

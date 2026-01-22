export type RadioSize = "sm" | "md" | "lg";
export interface RadioGroupContextValue {
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  size?: RadioSize;
}

export interface RadioProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  label?: string;
  helperText?: string;
  size?: RadioSize;
}

export interface RadioGroupProps {
  name: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  helperText?: string;
  error?: string;
  direction?: "horizontal" | "vertical";
  disabled?: boolean;
  size?: RadioSize;
  children: React.ReactNode;
  className?: string;
}

export type TextareaResize = "none" | "vertical" | "horizontal" | "both";

export interface TextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "children"
> {
  label?: string;
  helperText?: string;
  error?: string;
  maxLength?: number;
  showCount?: boolean;
  resize?: TextareaResize;
  autoGrow?: boolean;
  minRows?: number;
  maxRows?: number;
  fullWidth?: boolean;
}

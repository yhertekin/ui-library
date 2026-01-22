export type AlertVariant = "info" | "success" | "warning" | "error";
export interface AlertProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  variant?: AlertVariant;
  title?: React.ReactNode;
  showIcon?: boolean;
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  action?: React.ReactNode;
  children?: React.ReactNode;
}

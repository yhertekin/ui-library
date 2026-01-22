export type PaginationSize = "sm" | "md" | "lg";
export type PaginationVariant = "default" | "outlined" | "simple";

export interface PaginationProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "onChange"
> {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  size?: PaginationSize;
  variant?: PaginationVariant;
  siblings?: number;
  boundaries?: number;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  disabled?: boolean;
}

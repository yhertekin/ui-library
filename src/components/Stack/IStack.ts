export type StackAs = "div" | "section" | "article" | "nav" | "ul" | "ol";
export type StackDirection = "horizontal" | "vertical";
export type StackSpacing = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type StackAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type StackJustify =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";

export interface StackProps extends React.HTMLAttributes<HTMLElement> {
  direction?: StackDirection;
  spacing?: StackSpacing;
  align?: StackAlign;
  justify?: StackJustify;
  wrap?: boolean;
  reverse?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
  as?: StackAs;
  children: React.ReactNode;
}

export type FlexDirection = "row" | "row-reverse" | "column" | "column-reverse";
export type FlexWrap = "nowrap" | "wrap" | "wrap-reverse";
export type FlexAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type FlexJustify =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";
export type FlexGap = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export interface FlexProps extends React.HTMLAttributes<HTMLElement> {
  direction?: FlexDirection;
  wrap?: FlexWrap;
  align?: FlexAlign;
  justify?: FlexJustify;
  gap?: FlexGap;
  rowGap?: FlexGap;
  columnGap?: FlexGap;
  inline?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
  as?:
    | "div"
    | "section"
    | "article"
    | "nav"
    | "header"
    | "footer"
    | "main"
    | "span"
    | "ul"
    | "ol";
  children: React.ReactNode;
}

export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type GridGap = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export interface GridProps extends React.HTMLAttributes<HTMLElement> {
  columns?: GridColumns;
  columnsSm?: GridColumns;
  columnsMd?: GridColumns;
  columnsLg?: GridColumns;
  columnsXl?: GridColumns;
  gap?: GridGap;
  rowGap?: GridGap;
  columnGap?: GridGap;
  alignItems?: "start" | "center" | "end" | "stretch";
  justifyItems?: "start" | "center" | "end" | "stretch";
  as?: "div" | "section" | "article" | "ul";
  children: React.ReactNode;
}

export interface GridItemProps extends React.HTMLAttributes<HTMLElement> {
  colSpan?: GridColumns | "full";
  colSpanSm?: GridColumns | "full";
  colSpanMd?: GridColumns | "full";
  colSpanLg?: GridColumns | "full";
  colSpanXl?: GridColumns | "full";
  rowSpan?: number;
  colStart?: GridColumns;
  rowStart?: number;
  as?: "div" | "li" | "article" | "section";
  children: React.ReactNode;
}

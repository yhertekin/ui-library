export type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";
export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  centered?: boolean;
  padding?: boolean;
  as?: "div" | "section" | "article" | "main" | "header" | "footer";
  children: React.ReactNode;
}

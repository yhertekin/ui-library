import { forwardRef } from "react";
import type { GridItemProps, GridProps } from "./IGrid";
import { classNames } from "../../utils";
import styles from "./Grid.module.scss";

const GridRoot = forwardRef<HTMLElement, GridProps>(
  (
    {
      columns = 12,
      columnsSm,
      columnsMd,
      columnsLg,
      columnsXl,
      gap = "md",
      rowGap,
      columnGap,
      alignItems,
      justifyItems,
      as = "div",
      children,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const gridClasses = classNames(
      styles.grid,
      styles[`cols-${columns}`],
      columnsSm && styles[`cols-sm-${columnsSm}`],
      columnsMd && styles[`cols-md-${columnsMd}`],
      columnsLg && styles[`cols-lg-${columnsLg}`],
      columnsXl && styles[`cols-xl-${columnsXl}`],
      styles[`gap-${gap}`],
      rowGap && styles[`row-gap-${rowGap}`],
      columnGap && styles[`col-gap-${columnGap}`],
      alignItems && styles[`align-${alignItems}`],
      justifyItems && styles[`justify-${justifyItems}`],
      className,
    );

    const Component = as;

    return (
      <Component
        ref={ref as any}
        className={gridClasses}
        style={style}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

const GridItem = forwardRef<HTMLElement, GridItemProps>(
  (
    {
      colSpan,
      colSpanSm,
      colSpanMd,
      colSpanLg,
      colSpanXl,
      rowSpan,
      colStart,
      rowStart,
      as = "div",
      children,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const itemClasses = classNames(
      styles.item,
      colSpan && styles[`span-${colSpan}`],
      colSpanSm && styles[`span-sm-${colSpanSm}`],
      colSpanMd && styles[`span-md-${colSpanMd}`],
      colSpanLg && styles[`span-lg-${colSpanLg}`],
      colSpanXl && styles[`span-xl-${colSpanXl}`],
      className,
    );

    const itemStyle: React.CSSProperties = {
      ...style,
      ...(rowSpan && { gridRow: `span ${rowSpan}` }),
      ...(colStart && { gridColumnStart: colStart }),
      ...(rowStart && { gridRowStart: rowStart }),
    };

    const Component = as;

    return (
      <Component
        ref={ref as any}
        className={itemClasses}
        style={itemStyle}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

// Compose Grid with Item
export const Grid = Object.assign(GridRoot, {
  Item: GridItem,
});

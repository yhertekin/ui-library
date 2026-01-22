import { forwardRef } from "react";
import type { FlexProps } from "./IFlex";
import { classNames } from "../../utils";
import styles from "./Flex.module.scss";

export const Flex = forwardRef<HTMLElement, FlexProps>(
  (
    {
      direction = "row",
      wrap = "nowrap",
      align,
      justify,
      gap,
      rowGap,
      columnGap,
      inline = false,
      fullWidth = false,
      fullHeight = false,
      as = "div",
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const flexClasses = classNames(
      styles.flex,
      inline && styles.inline,
      styles[`direction-${direction}`],
      styles[`wrap-${wrap}`],
      align && styles[`align-${align}`],
      justify && styles[`justify-${justify}`],
      gap && styles[`gap-${gap}`],
      rowGap && styles[`row-gap-${rowGap}`],
      columnGap && styles[`col-gap-${columnGap}`],
      fullWidth && styles.fullWidth,
      fullHeight && styles.fullHeight,
      className,
    );

    const Component = as;

    return (
      <Component ref={ref as any} className={flexClasses} {...props}>
        {children}
      </Component>
    );
  },
);

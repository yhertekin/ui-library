import { forwardRef } from "react";
import { classNames } from "../../utils";
import styles from "./Stack.module.scss";
import type { StackProps } from "./IStack";

export const Stack = forwardRef<HTMLElement, StackProps>(
  (
    {
      direction = "vertical",
      spacing = "md",
      align,
      justify,
      wrap = false,
      reverse = false,
      fullWidth = false,
      fullHeight = false,
      as = "div",
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const stackClasses = classNames(
      styles.stack,
      styles[direction],
      styles[`spacing-${spacing}`],
      align && styles[`align-${align}`],
      justify && styles[`justify-${justify}`],
      wrap && styles.wrap,
      reverse && styles.reverse,
      fullWidth && styles.fullWidth,
      fullHeight && styles.fullHeight,
      className,
    );

    const Component = as;

    return (
      <Component ref={ref as any} className={stackClasses} {...props}>
        {children}
      </Component>
    );
  },
);

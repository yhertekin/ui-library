import { forwardRef } from "react";
import type { ContainerProps } from "./IContainer";
import { classNames } from "../../utils";
import styles from "./Container.module.scss";

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      size = "lg",
      centered = true,
      padding = true,
      as: Component = "div",
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const containerClasses = classNames(
      styles.container,
      styles[size],
      centered && styles.centered,
      padding && styles.padding,
      className,
    );
    return (
      <Component ref={ref} className={containerClasses} {...props}>
        {children}
      </Component>
    );
  },
);

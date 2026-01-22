import { forwardRef } from "react";
import type { BadgeProps } from "./IBadge";
import { classNames } from "../../utils";
import styles from "./Badge.module.scss";

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "default",
      size = "md",
      pill = false,
      outline = false,
      dot = false,
      icon,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const badgeClasses = classNames(
      styles.badge,
      styles[variant],
      styles[size],
      pill && styles.pill,
      outline && styles.outline,
      dot && styles.dot,
      className,
    );

    if (dot) {
      return (
        <span
          ref={ref}
          className={badgeClasses}
          {...props}
          aria-hidden="true"
        />
      );
    }

    return (
      <span ref={ref} className={badgeClasses} {...props}>
        {icon && <span className={styles.icon}>{icon}</span>}
        {children}
      </span>
    );
  },
);

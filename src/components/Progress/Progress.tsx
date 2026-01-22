import { forwardRef } from "react";
import { classNames } from "../../utils";
import styles from "./Progress.module.scss";
import type { ProgressProps } from "./IProgress";

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value,
      max = 100,
      size = "md",
      variant = "primary",
      showLabel = false,
      label,
      striped = false,
      animated = false,
      indeterminate = false,
      className,
      ...props
    },
    ref,
  ) => {
    const percentage = indeterminate
      ? 100
      : Math.min(Math.max((value / max) * 100, 0), 100);
    const displayLabel =
      label !== undefined ? label : `${Math.round(percentage)}%`;

    return (
      <div
        ref={ref}
        className={classNames(styles.progress, styles[size], className)}
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={
          indeterminate ? "Loading" : `${Math.round(percentage)}% complete`
        }
        {...props}
      >
        <div className={styles.track}>
          <div
            className={classNames(
              styles.bar,
              styles[variant],
              striped && styles.striped,
              animated && styles.animated,
              indeterminate && styles.indeterminate,
            )}
            style={{ width: indeterminate ? "100%" : `${percentage}%` }}
          />
        </div>
        {showLabel && !indeterminate && (
          <span className={styles.label}>{displayLabel}</span>
        )}
      </div>
    );
  },
);

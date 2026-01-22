import { forwardRef, useId } from "react";
import { classNames } from "../../utils";
import styles from "./Switch.module.scss";
import type { SwitchProps } from "./ISwitch";

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      label,
      helperText,
      size = "md",
      labelPosition = "right",
      className,
      disabled,
      id: providedId,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;

    const containerClasses = classNames(
      styles.container,
      styles[size],
      styles[`label-${labelPosition}`],
      disabled && styles.disabled,
      className,
    );

    return (
      <div className={containerClasses}>
        <label className={styles.wrapper}>
          {label && labelPosition === "left" && (
            <span className={styles.label}>{label}</span>
          )}

          <input
            ref={ref}
            type="checkbox"
            id={inputId}
            role="switch"
            className={styles.input}
            disabled={disabled}
            {...props}
          />
          <span className={styles.switch} aria-hidden="true">
            <span className={styles.thumb} />
          </span>

          {label && labelPosition === "right" && (
            <span className={styles.label}>{label}</span>
          )}
        </label>

        {helperText && (
          <div className={styles.message}>
            <span className={styles.helperText}>{helperText}</span>
          </div>
        )}
      </div>
    );
  },
);

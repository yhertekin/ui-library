import { forwardRef, useId } from "react";
import type { InputProps } from "./IInput";
import { classNames } from "../../utils";
import styles from "./Input.module.scss";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      fullWidth = false,
      leftIcon,
      rightIcon,
      className,
      disabled,
      id: providedId,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText && !error ? `${inputId}-helper` : undefined;

    const containerClasses = classNames(
      styles.container,
      fullWidth && styles.fullWidth,
      className,
    );

    const wrapperClasses = classNames(
      styles.inputWrapper,
      styles[size],
      error && styles.error,
      disabled && styles.disabled,
      !!leftIcon && styles.hasLeftIcon,
      !!rightIcon && styles.hasRightIcon,
    );

    return (
      <div className={containerClasses}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}
        <div className={wrapperClasses}>
          {leftIcon && (
            <span className={styles.icon} aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={styles.input}
            disabled={disabled}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={errorId || helperId}
            {...props}
          />
          {rightIcon && (
            <span className={styles.icon} aria-hidden="true">
              {rightIcon}
            </span>
          )}
          {error && (
            <span id={errorId} className={styles.errorText} role="alert">
              {error}
            </span>
          )}
          {helperText && !error && (
            <span id={helperId} className={styles.helperText}>
              {helperText}
            </span>
          )}
        </div>
      </div>
    );
  },
);

import React, { forwardRef, useId, useState, useEffect, useRef } from "react";
import { classNames } from "../../utils";
import styles from "./Textarea.module.scss";
import type { TextareaProps } from "./ITextarea";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      maxLength,
      showCount = false,
      resize = "vertical",
      autoGrow = false,
      minRows = 3,
      maxRows = 10,
      fullWidth = false,
      className,
      disabled,
      id: providedId,
      value,
      defaultValue,
      onChange,
      rows,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText && !error ? `${inputId}-helper` : undefined;

    const internalRef = useRef<HTMLTextAreaElement>(null);
    const textareaRef =
      (ref as React.RefObject<HTMLTextAreaElement>) || internalRef;

    const [charCount, setCharCount] = useState(() => {
      const initialValue = value ?? defaultValue ?? "";
      return String(initialValue).length;
    });

    useEffect(() => {
      if (autoGrow && textareaRef.current) {
        const textarea = textareaRef.current;
        textarea.style.height = "auto";

        const computedStyle = window.getComputedStyle(textarea);
        const lineHeight = parseInt(computedStyle.lineHeight) || 20;
        const paddingTop = parseInt(computedStyle.paddingTop) || 0;
        const paddingBottom = parseInt(computedStyle.paddingBottom) || 0;
        const borderTop = parseInt(computedStyle.borderTopWidth) || 0;
        const borderBottom = parseInt(computedStyle.borderBottomWidth) || 0;

        const minHeight =
          lineHeight * minRows +
          paddingTop +
          paddingBottom +
          borderTop +
          borderBottom;
        const maxHeight =
          lineHeight * maxRows +
          paddingTop +
          paddingBottom +
          borderTop +
          borderBottom;

        const newHeight = Math.min(
          Math.max(textarea.scrollHeight, minHeight),
          maxHeight,
        );
        textarea.style.height = `${newHeight}px`;
      }
    }, [value, autoGrow, minRows, maxRows, textareaRef]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCharCount(e.target.value.length);
      onChange?.(e);
    };

    const containerClasses = classNames(
      styles.container,
      fullWidth && styles.fullWidth,
      className,
    );

    const textareaClasses = classNames(
      styles.textarea,
      styles[`resize-${resize}`],
      error && styles.error,
      disabled && styles.disabled,
      autoGrow && styles.autoGrow,
    );

    const shouldShowCount = showCount || maxLength !== undefined;

    return (
      <div className={containerClasses}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}

        <textarea
          ref={textareaRef}
          id={inputId}
          className={textareaClasses}
          disabled={disabled}
          maxLength={maxLength}
          rows={autoGrow ? minRows : rows || 3}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={errorId || helperId}
          {...props}
        />

        <div className={styles.bottomRow}>
          <div className={styles.messages}>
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

          {shouldShowCount && (
            <span
              className={classNames(
                styles.charCount,
                !!(maxLength && charCount >= maxLength) &&
                  styles.charCountLimit,
              )}
            >
              {charCount}
              {maxLength ? `/${maxLength}` : ""}
            </span>
          )}
        </div>
      </div>
    );
  },
);

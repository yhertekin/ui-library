import { forwardRef, useId } from "react";
import type { CheckboxGroupProps, CheckboxProps } from "./ICheckbox";
import { classNames } from "../../utils";
import styles from "./Checkbox.module.scss";
import CheckIcon from "@mui/icons-material/Check";
import RemoveIcon from "@mui/icons-material/Remove";
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      indeterminate = false,
      className,
      disabled,
      id: providedId,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;

    const setRef = (element: HTMLInputElement | null) => {
      if (element) {
        element.indeterminate = indeterminate;
      }
      if (typeof ref === "function") {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    };
    const containerClasses = classNames(
      styles.container,
      styles[size],
      disabled && styles.disabled,
      error && styles.error,
      className,
    );

    return (
      <div className={containerClasses}>
        <label className={styles.wrapper}>
          <input
            ref={setRef}
            type="checkbox"
            id={inputId}
            className={styles.input}
            disabled={disabled}
            aria-invalid={error ? "true" : undefined}
            {...props}
          />

          <span className={styles.checkbox} aria-hidden="true">
            <CheckIcon className={styles.checkIcon} />
            <RemoveIcon className={styles.indeterminateIcon} />
          </span>

          {label && <span className={styles.label}>{label}</span>}
        </label>
        {(helperText || error) && (
          <div className={styles.message}>
            {error ? (
              <span className={styles.errorText}>{error}</span>
            ) : (
              <span className={styles.helperText}>{helperText}</span>
            )}
          </div>
        )}
      </div>
    );
  },
);

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  helperText,
  error,
  direction = "vertical",
  children,
  className,
}) => {
  const groupClasses = classNames(
    styles.group,
    styles[`group-${direction}`],
    error && styles.groupError,
    className,
  );

  return (
    <fieldset className={groupClasses}>
      {label && <legend className={styles.groupLabel}>{label}</legend>}

      <div className={styles.groupItems}>{children}</div>

      {(helperText || error) && (
        <div className={styles.groupMessage}>
          {error ? (
            <span className={styles.errorText}>{error}</span>
          ) : (
            <span className={styles.helperText}>{helperText}</span>
          )}
        </div>
      )}
    </fieldset>
  );
};

import React, { forwardRef, useId, createContext, useContext } from "react";
import { classNames } from "../../utils";
import styles from "./Radio.module.scss";
import type {
  RadioGroupContextValue,
  RadioGroupProps,
  RadioProps,
} from "./IRadio";

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      label,
      helperText,
      size: sizeProp,
      className,
      disabled: disabledProp,
      name: nameProp,
      value,
      checked: checkedProp,
      onChange: onChangeProp,
      id: providedId,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;

    const groupContext = useContext(RadioGroupContext);

    const name = nameProp ?? groupContext?.name;
    const disabled = disabledProp ?? groupContext?.disabled ?? false;
    const size = sizeProp ?? groupContext?.size ?? "md";

    // Determine checked state
    const isControlledByGroup =
      groupContext !== null && groupContext.value !== undefined;
    const checked = isControlledByGroup
      ? groupContext.value === value
      : checkedProp;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (groupContext?.onChange && value !== undefined) {
        groupContext.onChange(String(value));
      }
      onChangeProp?.(e);
    };

    const containerClasses = classNames(
      styles.container,
      styles[size],
      disabled && styles.disabled,
      className,
    );

    return (
      <div className={containerClasses}>
        <label className={styles.wrapper}>
          <input
            ref={ref}
            type="radio"
            id={inputId}
            name={name}
            value={value}
            checked={checked}
            disabled={disabled}
            onChange={handleChange}
            className={styles.input}
            {...props}
          />

          <span className={styles.radio} aria-hidden="true">
            <span className={styles.dot} />
          </span>

          {label && <span className={styles.label}>{label}</span>}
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

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  value,
  defaultValue,
  onChange,
  label,
  helperText,
  error,
  direction = "vertical",
  disabled = false,
  size = "md",
  children,
  className,
}) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleChange = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const groupClasses = classNames(
    styles.group,
    styles[`group-${direction}`],
    error && styles.groupError,
    className,
  );

  const contextValue: RadioGroupContextValue = {
    name,
    value: currentValue,
    onChange: handleChange,
    disabled,
    size,
  };

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <fieldset className={groupClasses} role="radiogroup">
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
    </RadioGroupContext.Provider>
  );
};

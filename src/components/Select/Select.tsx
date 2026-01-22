import React, { forwardRef, useId, useState, useRef, useEffect } from "react";
import { classNames } from "../../utils";
import { useClickOutside } from "../../hooks";
import styles from "./Select.module.scss";
import type { SelectOption, SelectProps } from "./ISelect";
import CheckIcon from "@mui/icons-material/Check";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      options,
      value,
      defaultValue,
      onChange,
      placeholder = "Select an option",
      label,
      helperText,
      error,
      size = "md",
      disabled = false,
      fullWidth = false,
      searchable = false,
      className,
      id: providedId,
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;
    const listboxId = `${inputId}-listbox`;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText && !error ? `${inputId}-helper` : undefined;

    const containerRef = useRef<HTMLDivElement>(
      null,
    ) as React.RefObject<HTMLDivElement>;
    const inputRef = useRef<HTMLInputElement>(null);

    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const [internalValue, setInternalValue] = useState(defaultValue || "");
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const selectedOption = options.find((opt) => opt.value === currentValue);

    const filteredOptions =
      searchable && searchQuery
        ? options.filter((opt) =>
            opt.label.toLowerCase().includes(searchQuery.toLowerCase()),
          )
        : options;

    useClickOutside(containerRef, () => {
      setIsOpen(false);
      setSearchQuery("");
    });

    // Handle opening
    const handleOpen = () => {
      if (disabled) return;
      setIsOpen(true);
      setHighlightedIndex(-1);
      if (searchable) {
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    };

    // Handle selection
    const handleSelect = (option: SelectOption) => {
      if (option.disabled) return;

      if (!isControlled) {
        setInternalValue(option.value);
      }
      onChange?.(option.value);
      setIsOpen(false);
      setSearchQuery("");
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case "Enter":
        case " ":
          e.preventDefault();
          if (!isOpen) {
            handleOpen();
          } else if (
            highlightedIndex >= 0 &&
            filteredOptions[highlightedIndex]
          ) {
            handleSelect(filteredOptions[highlightedIndex]);
          }
          break;
        case "ArrowDown":
          e.preventDefault();
          if (!isOpen) {
            handleOpen();
          } else {
            setHighlightedIndex((prev) =>
              prev < filteredOptions.length - 1 ? prev + 1 : prev,
            );
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          if (isOpen) {
            setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : prev));
          }
          break;
        case "Escape":
          setIsOpen(false);
          setSearchQuery("");
          break;
        case "Tab":
          setIsOpen(false);
          setSearchQuery("");
          break;
      }
    };

    useEffect(() => {
      setHighlightedIndex(-1);
    }, [searchQuery]);

    const containerClasses = classNames(
      styles.container,
      fullWidth && styles.fullWidth,
      className,
    );

    const triggerClasses = classNames(
      styles.trigger,
      styles[size],
      isOpen && styles.open,
      error && styles.error,
      disabled && styles.disabled,
    );

    return (
      <div ref={containerRef} className={containerClasses}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}

        <div
          ref={ref}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={errorId || helperId}
          tabIndex={disabled ? -1 : 0}
          className={triggerClasses}
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
        >
          {searchable && isOpen ? (
            <input
              ref={inputRef}
              type="text"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={selectedOption?.label || placeholder}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <span
              className={classNames(
                styles.value,
                !selectedOption && styles.placeholder,
              )}
            >
              {selectedOption?.label || placeholder}
            </span>
          )}

          <span className={styles.chevron} aria-hidden="true">
            <ExpandMoreIcon />
          </span>
        </div>

        {isOpen && (
          <ul
            id={listboxId}
            role="listbox"
            className={styles.dropdown}
            aria-label={label || "Options"}
          >
            {filteredOptions.length === 0 ? (
              <li className={styles.noOptions}>No options found</li>
            ) : (
              filteredOptions.map((option, index) => (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={option.value === currentValue}
                  aria-disabled={option.disabled}
                  className={classNames(
                    styles.option,
                    option.value === currentValue && styles.selected,
                    option.disabled && styles.optionDisabled,
                    index === highlightedIndex && styles.highlighted,
                  )}
                  onClick={() => handleSelect(option)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                >
                  {option.label}
                  {option.value === currentValue && (
                    <span className={styles.checkIcon} aria-hidden="true">
                      <CheckIcon />
                    </span>
                  )}
                </li>
              ))
            )}
          </ul>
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
    );
  },
);

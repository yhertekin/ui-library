import React, { forwardRef } from "react";
import { classNames } from "../../utils";
import styles from "./Button.module.scss";
import RefreshIcon from "@mui/icons-material/Refresh";
import type { ButtonProps } from "./IButton";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "sm",
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const buttonClasses = classNames(
      styles.button,
      styles[variant],
      styles[size],
      fullWidth && styles.fullWidth,
      isLoading && styles.loading,
      className,
    );
    return (
      <button
        ref={ref}
        type={type}
        className={buttonClasses}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading && <RefreshIcon />}
        <ButtonIcon icon={leftIcon} loading={isLoading} />
        <span className={styles.content}>{children}</span>
        <ButtonIcon icon={rightIcon} loading={isLoading} />
      </button>
    );
  },
);

interface ButtonIconProps {
  icon: React.ReactNode;
  loading: boolean;
}

const ButtonIcon = ({ icon, loading }: ButtonIconProps) => {
  if (icon && !loading) {
    return (
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    );
  }
  return null;
};

import React, { forwardRef, useState } from "react";
import { classNames } from "../../utils";
import styles from "./Alert.module.scss";

import InfoIcon from "@mui/icons-material/Info";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import CloseIcon from "@mui/icons-material/Close";
import type { AlertProps, AlertVariant } from "./IAlert";

const VariantIcons: Record<AlertVariant, React.ReactNode> = {
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <WarningIcon />,
  error: <ErrorIcon />,
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "info",
      title,
      showIcon = true,
      icon,
      dismissible = false,
      onDismiss,
      action,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const [isDismissed, setIsDismissed] = useState(false);

    const handleDismissed = () => {
      setIsDismissed(() => true);
      onDismiss?.();
    };

    if (isDismissed) return null;

    const displayIcon =
      icon !== undefined ? icon : showIcon ? VariantIcons[variant] : null;

    return (
      <div
        ref={ref}
        className={classNames(styles.alert, styles[variant], className)}
        role="alert"
        {...props}
      >
        {displayIcon && <span className={styles.icon}>{displayIcon}</span>}

        <div className={styles.content}>
          {title && <div className={styles.title}>{title}</div>}
          {children && <div className={styles.message}>{children}</div>}
        </div>

        {action && <div className={styles.action}>{action}</div>}
        {dismissible && (
          <button
            type="button"
            className={styles.dismissButton}
            onClick={handleDismissed}
            aria-label="Dismiss alert"
          >
            <CloseIcon />
          </button>
        )}
      </div>
    );
  },
);

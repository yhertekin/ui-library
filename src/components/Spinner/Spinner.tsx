import { forwardRef } from "react";
import { classNames } from "../../utils";
import styles from "./Spinner.module.scss";
import RefreshIcon from "@mui/icons-material/Refresh";
import type { SpinnerProps } from "./ISpinner";

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  (
    {
      size = "md",
      variant = "primary",
      label = "Loading",
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={classNames(
          styles.spinner,
          styles[size],
          styles[variant],
          className,
        )}
        role="status"
        aria-label={label}
        {...props}
      >
        <RefreshIcon className={styles.svg} />
        <span className={styles.srOnly}>{label}</span>
      </div>
    );
  },
);

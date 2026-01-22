import { forwardRef } from "react";
import type {
  CardBodyProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
} from "./ICard";
import { classNames } from "../../utils";
import styles from "./Card.module.scss";

const CardRoot = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "default",
      padding = "md",
      clickable = false,
      fullWidth = false,
      children,
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    const cardClasses = classNames(
      styles.card,
      styles[variant],
      styles[`padding-${padding}`],
      clickable && styles.clickable,
      fullWidth && styles.fullWidth,
      className,
    );

    return (
      <div
        ref={ref}
        className={cardClasses}
        onClick={onClick}
        role={clickable ? "button" : undefined}
        tabIndex={clickable ? 0 : undefined}
        onKeyDown={
          clickable
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
                }
              }
            : undefined
        }
        {...props}
      >
        {children}
      </div>
    );
  },
);

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ title, subtitle, action, children, className, ...props }, ref) => {
    const headerClasses = classNames(styles.header, className);
    if (children) {
      return (
        <div ref={ref} className={headerClasses} {...props}>
          {children}
        </div>
      );
    }
    return (
      <div ref={ref} className={headerClasses} {...props}>
        <div className={styles.headerContent}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        {action && <div className={styles.headerAction}>{action}</div>}
      </div>
    );
  },
);

const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ children, className, ...props }, ref) => {
    const bodyClasses = classNames(styles.body, className);

    return (
      <div ref={ref} className={bodyClasses} {...props}>
        {children}
      </div>
    );
  },
);

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ align = "right", children, className, ...props }, ref) => {
    const footerClasses = classNames(
      styles.footer,
      styles[`align-${align}`],
      className,
    );

    return (
      <div ref={ref} className={footerClasses} {...props}>
        {children}
      </div>
    );
  },
);

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
});

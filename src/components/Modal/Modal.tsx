import { forwardRef, useCallback, useEffect, useRef } from "react";
import type {
  ModalBodyProps,
  ModalFooterProps,
  ModalHeaderProps,
  ModalProps,
} from "./IModal";
import { classNames } from "../../utils";
import styles from "./Modal.module.scss";
import CloseIcon from "@mui/icons-material/Close";
import { createPortal } from "react-dom";

const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={classNames(styles.header, className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);

const ModalBody = forwardRef<HTMLDivElement, ModalBodyProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={classNames(styles.body, className)} {...props}>
        {children}
      </div>
    );
  },
);

const ModalFooter = forwardRef<HTMLDivElement, ModalFooterProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={classNames(styles.footer, className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);

const ModalRoot = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      isOpen,
      onClose,
      title,
      size = "md",
      closeOnOverlayClick = true,
      closeOnEscape = true,
      showCloseButton = true,
      centered = false,
      preventScroll = true,
      portalContainer,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);

    const handleKeyDown = useCallback(
      (event: KeyboardEvent) => {
        if (closeOnEscape && event.key === "Escape") {
          onClose();
        }
      },
      [closeOnEscape, onClose],
    );

    const handleOverlayClick = useCallback(
      (event: React.MouseEvent<HTMLDivElement>) => {
        if (closeOnOverlayClick && event.target === event.currentTarget) {
          onClose();
        }
      },
      [closeOnOverlayClick, onClose],
    );

    useEffect(() => {
      if (isOpen) {
        previousActiveElement.current = document.activeElement as HTMLElement;

        if (preventScroll) {
          document.body.style.overflow = "hidden";
        }

        document.addEventListener("keydown", handleKeyDown);

        setTimeout(() => {
          modalRef.current?.focus();
        }, 0);

        return () => {
          if (preventScroll) {
            document.body.style.overflow = "";
          }
          document.removeEventListener("keydown", handleKeyDown);

          previousActiveElement.current?.focus();
        };
      }
    }, [isOpen, preventScroll, handleKeyDown]);

    if (!isOpen) {
      return null;
    }

    const modalContent = (
      <div
        className={classNames(styles.overlay, centered && styles.centered)}
        onClick={handleOverlayClick}
        role="presentation"
      >
        <div
          ref={(node) => {
            (
              modalRef as React.MutableRefObject<HTMLDivElement | null>
            ).current = node;
            if (typeof ref === "function") {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          className={classNames(styles.modal, styles[size], className)}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? "modal-title" : undefined}
          tabIndex={-1}
          {...props}
        >
          {(title || showCloseButton) && (
            <div className={styles.header}>
              {title && (
                <h2 id="modal-title" className={styles.title}>
                  {title}
                </h2>
              )}
              {showCloseButton && (
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  <CloseIcon />
                </button>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    );

    const container = portalContainer || document.body;
    return createPortal(modalContent, container);
  },
);

export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
});

import { forwardRef, useMemo } from "react";
import { classNames } from "../../utils";
import styles from "./Pagination.module.scss";
import type { PaginationProps } from "./IPagination";

const usePaginationRange = (
  page: number,
  totalPages: number,
  siblings: number,
  boundaries: number,
): (number | "ellipsis")[] => {
  return useMemo(() => {
    const totalNumbers = siblings * 2 + 3 + boundaries * 2;

    if (totalNumbers >= totalPages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(page - siblings, boundaries + 1);
    const rightSiblingIndex = Math.min(
      page + siblings,
      totalPages - boundaries,
    );

    const shouldShowLeftEllipsis = leftSiblingIndex > boundaries + 2;
    const shouldShowRightEllipsis =
      rightSiblingIndex < totalPages - boundaries - 1;

    const range: (number | "ellipsis")[] = [];

    // Left boundary
    for (let i = 1; i <= boundaries; i++) {
      range.push(i);
    }

    // Left ellipsis
    if (shouldShowLeftEllipsis) {
      range.push("ellipsis");
    } else if (boundaries + 1 < leftSiblingIndex) {
      for (let i = boundaries + 1; i < leftSiblingIndex; i++) {
        range.push(i);
      }
    }

    // Middle range
    for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
      range.push(i);
    }

    // Right ellipsis
    if (shouldShowRightEllipsis) {
      range.push("ellipsis");
    } else if (rightSiblingIndex < totalPages - boundaries) {
      for (let i = rightSiblingIndex + 1; i <= totalPages - boundaries; i++) {
        range.push(i);
      }
    }

    // Right boundary
    for (let i = totalPages - boundaries + 1; i <= totalPages; i++) {
      if (i > rightSiblingIndex) {
        range.push(i);
      }
    }

    return range;
  }, [page, totalPages, siblings, boundaries]);
};

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      page,
      totalPages,
      onChange,
      size = "md",
      variant = "default",
      siblings = 1,
      boundaries = 1,
      showFirstLast = false,
      showPrevNext = true,
      disabled = false,
      className,
      ...props
    },
    ref,
  ) => {
    const range = usePaginationRange(page, totalPages, siblings, boundaries);

    const paginationClasses = classNames(
      styles.pagination,
      styles[size],
      styles[variant],
      disabled && styles.disabled,
      className,
    );

    const handlePageChange = (newPage: number) => {
      if (disabled || newPage < 1 || newPage > totalPages || newPage === page) {
        return;
      }
      onChange(newPage);
    };

    if (totalPages <= 0) {
      return null;
    }

    return (
      <nav
        ref={ref}
        className={paginationClasses}
        aria-label="Pagination"
        {...props}
      >
        <ul className={styles.list}>
          {/* First button */}
          {showFirstLast && (
            <li>
              <button
                type="button"
                className={classNames(styles.button, styles.nav)}
                onClick={() => handlePageChange(1)}
                disabled={disabled || page === 1}
                aria-label="Go to first page"
              >
                <span className={styles.icon}>«</span>
              </button>
            </li>
          )}

          {/* Previous button */}
          {showPrevNext && (
            <li>
              <button
                type="button"
                className={classNames(styles.button, styles.nav)}
                onClick={() => handlePageChange(page - 1)}
                disabled={disabled || page === 1}
                aria-label="Go to previous page"
              >
                <span className={styles.icon}>‹</span>
              </button>
            </li>
          )}

          {/* Page numbers */}
          {range.map((item, index) => {
            if (item === "ellipsis") {
              return (
                <li key={`ellipsis-${index}`}>
                  <span className={styles.ellipsis}>…</span>
                </li>
              );
            }

            return (
              <li key={item}>
                <button
                  type="button"
                  className={classNames(
                    styles.button,
                    styles.page,
                    item === page && styles.active,
                  )}
                  onClick={() => handlePageChange(item)}
                  disabled={disabled}
                  aria-label={`Go to page ${item}`}
                  aria-current={item === page ? "page" : undefined}
                >
                  {item}
                </button>
              </li>
            );
          })}

          {/* Next button */}
          {showPrevNext && (
            <li>
              <button
                type="button"
                className={classNames(styles.button, styles.nav)}
                onClick={() => handlePageChange(page + 1)}
                disabled={disabled || page === totalPages}
                aria-label="Go to next page"
              >
                <span className={styles.icon}>›</span>
              </button>
            </li>
          )}

          {/* Last button */}
          {showFirstLast && (
            <li>
              <button
                type="button"
                className={classNames(styles.button, styles.nav)}
                onClick={() => handlePageChange(totalPages)}
                disabled={disabled || page === totalPages}
                aria-label="Go to last page"
              >
                <span className={styles.icon}>»</span>
              </button>
            </li>
          )}
        </ul>
      </nav>
    );
  },
);

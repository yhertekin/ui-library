import React, { forwardRef, useState } from "react";
import { classNames } from "../../utils";
import styles from "./Avatar.module.scss";
import type { AvatarGroupProps, AvatarProps } from "./IAvatar";
import PersonIcon from "@mui/icons-material/Person";

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const getColorFromName = (name: string): string => {
  const colors = [
    "#ef4444",
    "#f97316",
    "#f59e0b",
    "#eab308",
    "#84cc16",
    "#22c55e",
    "#10b981",
    "#14b8a6",
    "#06b6d4",
    "#0ea5e9",
    "#3b82f6",
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#d946ef",
    "#ec4899",
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
};

const AvatarRoot = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      size = "md",
      shape = "circle",
      status,
      fallback,
      bordered = false,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const [imageError, setImageError] = useState(false);

    const avatarClasses = classNames(
      styles.avatar,
      styles[size],
      styles[shape],
      bordered && styles.bordered,
      className,
    );

    const showImage = src && !imageError;
    const showInitials = !showImage && name;
    const showFallback = !showImage && !showInitials;

    const avatarStyle: React.CSSProperties = {
      ...style,
      ...(showInitials && { backgroundColor: getColorFromName(name!) }),
    };

    return (
      <div ref={ref} className={avatarClasses} style={avatarStyle} {...props}>
        {showImage && (
          <div style={{ overflow: "hidden" }} className={avatarClasses}>
            <img
              src={src}
              alt={alt || name || "avatar"}
              className={styles.image}
              onError={() => setImageError(() => true)}
            />
          </div>
        )}

        {showInitials && (
          <span className={styles.initials}>{getInitials(name!)}</span>
        )}

        {showFallback && (
          <span className={styles.fallback}>
            {fallback || <PersonIcon className={styles.fallbackIcon} />}
          </span>
        )}
        {status && (
          <span
            className={classNames(styles.status, styles[`status-${status}`])}
          />
        )}
      </div>
    );
  },
);

const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ max, size = "md", children, className, ...props }, ref) => {
    const childArray = React.Children.toArray(children);
    const visibleCount = max
      ? Math.min(max, childArray.length)
      : childArray.length;

    const overflowCount = max ? childArray.length - max : 0;

    const groupClasses = classNames(styles.group, className);

    return (
      <div ref={ref} className={groupClasses} {...props}>
        {childArray.slice(0, visibleCount).map((child, index) => {
          if (React.isValidElement<AvatarProps>(child)) {
            return React.cloneElement(child, {
              key: index,
              size: size,
              bordered: true,
              className: classNames(child.props.className, styles.groupItem),
            });
          }
          return child;
        })}

        {overflowCount > 0 && (
          <div
            className={classNames(
              styles.avatar,
              styles[size],
              styles.circle,
              styles.bordered,
              styles.overflow,
              styles.groupItem,
            )}
          >
            <span className={styles.overflowText}>+{overflowCount}</span>
          </div>
        )}
      </div>
    );
  },
);

export const Avatar = Object.assign(AvatarRoot, {
  Group: AvatarGroup,
});

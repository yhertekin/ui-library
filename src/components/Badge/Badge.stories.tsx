import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";
import { Stack } from "../Stack";

/**
 * The Badge component is used to highlight status, counts, or categories.
 * It supports multiple variants, sizes, and styles.
 */
const meta: Meta<typeof Badge> = {
  title: "Data Display/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "success",
        "warning",
        "danger",
        "info",
      ],
      description: "Visual variant",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the badge",
    },
    pill: {
      control: "boolean",
      description: "Render as pill (fully rounded)",
    },
    outline: {
      control: "boolean",
      description: "Render as outline style",
    },
    dot: {
      control: "boolean",
      description: "Show dot indicator",
    },
  },
  args: {
    variant: "default",
    size: "md",
    children: "Badge",
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

// ===================
// BASIC EXAMPLES
// ===================

/** Default badge */
export const Default: Story = {};

/** All variants */
export const Variants: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="sm" wrap>
      <Badge variant="default">Default</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Info</Badge>
    </Stack>
  ),
};

// ===================
// SIZES
// ===================

/** All sizes */
export const Sizes: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="md" align="center">
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </Stack>
  ),
};

// ===================
// STYLES
// ===================

/** Pill badges */
export const Pill: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="sm" wrap>
      <Badge variant="default" pill>
        Default
      </Badge>
      <Badge variant="primary" pill>
        Primary
      </Badge>
      <Badge variant="secondary" pill>
        Secondary
      </Badge>
      <Badge variant="success" pill>
        Success
      </Badge>
      <Badge variant="warning" pill>
        Warning
      </Badge>
      <Badge variant="danger" pill>
        Danger
      </Badge>
      <Badge variant="info" pill>
        Info
      </Badge>
    </Stack>
  ),
};

/** Outline badges */
export const Outline: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="sm" wrap>
      <Badge variant="default" outline>
        Default
      </Badge>
      <Badge variant="primary" outline>
        Primary
      </Badge>
      <Badge variant="secondary" outline>
        Secondary
      </Badge>
      <Badge variant="success" outline>
        Success
      </Badge>
      <Badge variant="warning" outline>
        Warning
      </Badge>
      <Badge variant="danger" outline>
        Danger
      </Badge>
      <Badge variant="info" outline>
        Info
      </Badge>
    </Stack>
  ),
};

/** Outline pill badges */
export const OutlinePill: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="sm" wrap>
      <Badge variant="primary" outline pill>
        Primary
      </Badge>
      <Badge variant="success" outline pill>
        Success
      </Badge>
      <Badge variant="danger" outline pill>
        Danger
      </Badge>
    </Stack>
  ),
};

// ===================
// DOT INDICATORS
// ===================

/** Dot indicators */
export const DotIndicators: Story = {
  render: () => (
    <Stack spacing="lg">
      <Stack direction="horizontal" spacing="md" align="center">
        <Badge variant="default" dot />
        <Badge variant="primary" dot />
        <Badge variant="success" dot />
        <Badge variant="warning" dot />
        <Badge variant="danger" dot />
        <Badge variant="info" dot />
      </Stack>
      <Stack direction="horizontal" spacing="md" align="center">
        <Badge variant="success" dot size="sm" />
        <Badge variant="success" dot size="md" />
        <Badge variant="success" dot size="lg" />
      </Stack>
    </Stack>
  ),
};

// ===================
// WITH ICONS
// ===================

/** Badges with icons */
export const WithIcons: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="sm" wrap>
      <Badge variant="success" icon={<span>✓</span>}>
        Verified
      </Badge>
      <Badge variant="warning" icon={<span>⚠</span>}>
        Warning
      </Badge>
      <Badge variant="danger" icon={<span>✕</span>}>
        Error
      </Badge>
      <Badge variant="info" icon={<span>ℹ</span>}>
        Info
      </Badge>
      <Badge variant="primary" pill icon={<span>★</span>}>
        Featured
      </Badge>
    </Stack>
  ),
};

// ===================
// REAL-WORLD EXAMPLES
// ===================

/** Status badges */
export const StatusBadges: Story = {
  render: () => (
    <Stack spacing="md">
      <Stack direction="horizontal" spacing="sm" align="center">
        <Badge variant="success" dot />
        <span>Online</span>
      </Stack>
      <Stack direction="horizontal" spacing="sm" align="center">
        <Badge variant="warning" dot />
        <span>Away</span>
      </Stack>
      <Stack direction="horizontal" spacing="sm" align="center">
        <Badge variant="danger" dot />
        <span>Offline</span>
      </Stack>
    </Stack>
  ),
};

/** Notification count */
export const NotificationCount: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="lg">
      <div style={{ position: "relative", display: "inline-block" }}>
        <span style={{ fontSize: "24px" }}>🔔</span>
        <Badge
          variant="danger"
          size="sm"
          pill
          style={{
            position: "absolute",
            top: "-4px",
            right: "-8px",
            minWidth: "18px",
          }}
        >
          3
        </Badge>
      </div>
      <div style={{ position: "relative", display: "inline-block" }}>
        <span style={{ fontSize: "24px" }}>✉️</span>
        <Badge
          variant="primary"
          size="sm"
          pill
          style={{
            position: "absolute",
            top: "-4px",
            right: "-8px",
            minWidth: "18px",
          }}
        >
          12
        </Badge>
      </div>
      <div style={{ position: "relative", display: "inline-block" }}>
        <span style={{ fontSize: "24px" }}>🛒</span>
        <Badge
          variant="success"
          size="sm"
          pill
          style={{
            position: "absolute",
            top: "-4px",
            right: "-8px",
            minWidth: "18px",
          }}
        >
          99+
        </Badge>
      </div>
    </Stack>
  ),
};

/** Tag list */
export const TagList: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="sm" wrap>
      <Badge variant="primary" pill>
        React
      </Badge>
      <Badge variant="info" pill>
        TypeScript
      </Badge>
      <Badge variant="secondary" pill>
        SCSS
      </Badge>
      <Badge variant="success" pill>
        Vite
      </Badge>
      <Badge variant="warning" pill>
        Storybook
      </Badge>
    </Stack>
  ),
};

/** Table row status */
export const TableRowStatus: Story = {
  render: () => (
    <div
      style={{
        background: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f9fafb" }}>
            <th
              style={{
                padding: "12px 16px",
                textAlign: "left",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              Order
            </th>
            <th
              style={{
                padding: "12px 16px",
                textAlign: "left",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              Customer
            </th>
            <th
              style={{
                padding: "12px 16px",
                textAlign: "left",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              #1234
            </td>
            <td
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              John Doe
            </td>
            <td
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <Badge variant="success" size="sm">
                Completed
              </Badge>
            </td>
          </tr>
          <tr>
            <td
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              #1235
            </td>
            <td
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              Jane Smith
            </td>
            <td
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <Badge variant="warning" size="sm">
                Pending
              </Badge>
            </td>
          </tr>
          <tr>
            <td style={{ padding: "12px 16px" }}>#1236</td>
            <td style={{ padding: "12px 16px" }}>Bob Wilson</td>
            <td style={{ padding: "12px 16px" }}>
              <Badge variant="danger" size="sm">
                Cancelled
              </Badge>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  ),
};

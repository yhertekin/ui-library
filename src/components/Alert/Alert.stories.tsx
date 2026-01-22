import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./Alert";
import { Button } from "../Button";
import { Stack } from "../Stack";

/**
 * The Alert component displays important messages with different severity levels.
 * It supports titles, icons, actions, and can be dismissible.
 */
const meta: Meta<typeof Alert> = {
  title: "Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
      description: "Visual variant",
    },
    showIcon: {
      control: "boolean",
      description: "Show icon",
    },
    dismissible: {
      control: "boolean",
      description: "Allow dismissing",
    },
  },
  args: {
    variant: "info",
    showIcon: true,
    dismissible: false,
    children: "This is an alert message.",
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

// ===================
// BASIC EXAMPLES
// ===================

/** Default info alert */
export const Default: Story = {};

/** All variants */
export const Variants: Story = {
  render: () => (
    <Stack spacing="md">
      <Alert variant="info">
        This is an informational message for the user.
      </Alert>
      <Alert variant="success">
        Your changes have been saved successfully!
      </Alert>
      <Alert variant="warning">Your session will expire in 5 minutes.</Alert>
      <Alert variant="error">There was an error processing your request.</Alert>
    </Stack>
  ),
};

// ===================
// WITH TITLE
// ===================

/** Alerts with titles */
export const WithTitle: Story = {
  render: () => (
    <Stack spacing="md">
      <Alert variant="info" title="Information">
        This is an informational message with additional details that the user
        should know about.
      </Alert>
      <Alert variant="success" title="Success!">
        Your account has been created. You can now log in with your credentials.
      </Alert>
      <Alert variant="warning" title="Warning">
        Your password will expire in 3 days. Please update it to avoid losing
        access.
      </Alert>
      <Alert variant="error" title="Error">
        Failed to save changes. Please check your connection and try again.
      </Alert>
    </Stack>
  ),
};

// ===================
// DISMISSIBLE
// ===================

/** Dismissible alerts */
export const Dismissible: Story = {
  render: () => (
    <Stack spacing="md">
      <Alert variant="info" dismissible>
        Click the X to dismiss this alert.
      </Alert>
      <Alert variant="success" title="Saved!" dismissible>
        Your preferences have been updated.
      </Alert>
    </Stack>
  ),
};

// ===================
// WITH ACTIONS
// ===================

/** Alerts with action buttons */
export const WithActions: Story = {
  render: () => (
    <Stack spacing="md">
      <Alert
        variant="warning"
        title="Subscription Expiring"
        action={
          <Button size="sm" variant="primary">
            Renew Now
          </Button>
        }
      >
        Your subscription will expire in 7 days.
      </Alert>
      <Alert
        variant="error"
        title="Connection Lost"
        action={
          <Stack direction="horizontal" spacing="xs">
            <Button size="sm" variant="ghost">
              Dismiss
            </Button>
            <Button size="sm" variant="danger">
              Retry
            </Button>
          </Stack>
        }
      >
        Unable to connect to the server.
      </Alert>
      <Alert
        variant="info"
        action={
          <Button size="sm" variant="outline">
            Learn More
          </Button>
        }
      >
        A new version is available with exciting features.
      </Alert>
    </Stack>
  ),
};

// ===================
// ICONS
// ===================

/** Custom icons */
export const CustomIcons: Story = {
  render: () => (
    <Stack spacing="md">
      <Alert variant="info" icon={<span style={{ fontSize: "20px" }}>💡</span>}>
        Pro tip: You can use keyboard shortcuts for faster navigation.
      </Alert>
      <Alert
        variant="success"
        icon={<span style={{ fontSize: "20px" }}>🎉</span>}
      >
        Congratulations! You've completed all tasks.
      </Alert>
      <Alert
        variant="warning"
        icon={<span style={{ fontSize: "20px" }}>⚡</span>}
      >
        High server load detected. Performance may be affected.
      </Alert>
    </Stack>
  ),
};

/** No icons */
export const NoIcons: Story = {
  render: () => (
    <Stack spacing="md">
      <Alert variant="info" showIcon={false}>
        Alert without an icon.
      </Alert>
      <Alert variant="success" showIcon={false} title="Success">
        Alert with title but no icon.
      </Alert>
    </Stack>
  ),
};

// ===================
// REAL-WORLD EXAMPLES
// ===================

/** Form validation error */
export const FormValidation: Story = {
  render: () => (
    <Alert variant="error" title="Please fix the following errors:">
      <ul style={{ margin: "8px 0 0", paddingLeft: "20px" }}>
        <li>Email address is required</li>
        <li>Password must be at least 8 characters</li>
        <li>Please accept the terms and conditions</li>
      </ul>
    </Alert>
  ),
};

/** Cookie consent */
export const CookieConsent: Story = {
  render: () => (
    <Alert
      variant="info"
      showIcon={false}
      action={
        <Stack direction="horizontal" spacing="xs">
          <Button size="sm" variant="ghost">
            Decline
          </Button>
          <Button size="sm" variant="primary">
            Accept All
          </Button>
        </Stack>
      }
    >
      We use cookies to enhance your experience. By continuing to visit this
      site you agree to our use of cookies.
    </Alert>
  ),
};

/** System maintenance */
export const SystemMaintenance: Story = {
  render: () => (
    <Alert variant="warning" title="Scheduled Maintenance" dismissible>
      The system will be undergoing maintenance on Saturday, January 20th from
      2:00 AM to 6:00 AM EST. During this time, some features may be
      unavailable.
    </Alert>
  ),
};

/** Feature announcement */
export const FeatureAnnouncement: Story = {
  render: () => (
    <Alert
      variant="info"
      title="New Feature: Dark Mode"
      icon={<span style={{ fontSize: "20px" }}>✨</span>}
      action={
        <Button size="sm" variant="outline">
          Try It
        </Button>
      }
      dismissible
    >
      We've added dark mode support! You can enable it in your settings.
    </Alert>
  ),
};

/** Payment success */
export const PaymentSuccess: Story = {
  render: () => (
    <Alert variant="success" title="Payment Successful">
      <p style={{ margin: "0 0 8px" }}>
        Your payment of $99.00 has been processed successfully.
      </p>
      <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
        Transaction ID: TXN-2024-001234 • Receipt sent to john@example.com
      </p>
    </Alert>
  ),
};

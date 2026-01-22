import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "./Spinner";
import { Stack } from "../Stack";
import { Button } from "../Button";

const meta: Meta<typeof Spinner> = {
  title: "Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Size variant",
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "white", "current"],
      description: "Color variant",
    },
    label: {
      control: "text",
      description: "Loading label for screen readers",
    },
  },
  args: {
    size: "md",
    variant: "primary",
    label: "Loading",
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="lg" align="center">
      <Stack spacing="xs" align="center">
        <Spinner size="xs" />
        <span style={{ fontSize: "12px", color: "#6b7280" }}>xs</span>
      </Stack>
      <Stack spacing="xs" align="center">
        <Spinner size="sm" />
        <span style={{ fontSize: "12px", color: "#6b7280" }}>sm</span>
      </Stack>
      <Stack spacing="xs" align="center">
        <Spinner size="md" />
        <span style={{ fontSize: "12px", color: "#6b7280" }}>md</span>
      </Stack>
      <Stack spacing="xs" align="center">
        <Spinner size="lg" />
        <span style={{ fontSize: "12px", color: "#6b7280" }}>lg</span>
      </Stack>
      <Stack spacing="xs" align="center">
        <Spinner size="xl" />
        <span style={{ fontSize: "12px", color: "#6b7280" }}>xl</span>
      </Stack>
    </Stack>
  ),
};

export const ColorVariants: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="lg" align="center">
      <Stack spacing="xs" align="center">
        <Spinner variant="primary" />
        <span style={{ fontSize: "12px", color: "#6b7280" }}>primary</span>
      </Stack>
      <Stack spacing="xs" align="center">
        <Spinner variant="secondary" />
        <span style={{ fontSize: "12px", color: "#6b7280" }}>secondary</span>
      </Stack>
      <Stack
        spacing="xs"
        align="center"
        style={{ background: "#1f2937", padding: "16px", borderRadius: "8px" }}
      >
        <Spinner variant="white" />
        <span style={{ fontSize: "12px", color: "#9ca3af" }}>white</span>
      </Stack>
    </Stack>
  ),
};

export const CurrentColor: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="lg">
      <div style={{ color: "#ef4444" }}>
        <Spinner variant="current" />
      </div>
      <div style={{ color: "#10b981" }}>
        <Spinner variant="current" />
      </div>
      <div style={{ color: "#8b5cf6" }}>
        <Spinner variant="current" />
      </div>
      <div style={{ color: "#f59e0b" }}>
        <Spinner variant="current" />
      </div>
    </Stack>
  ),
};

export const WithText: Story = {
  render: () => (
    <Stack spacing="lg">
      <Stack direction="horizontal" spacing="sm" align="center">
        <Spinner size="sm" />
        <span>Loading...</span>
      </Stack>
      <Stack direction="horizontal" spacing="sm" align="center">
        <Spinner size="md" />
        <span>Please wait...</span>
      </Stack>
      <Stack spacing="sm" align="center">
        <Spinner size="lg" />
        <span>Loading content</span>
      </Stack>
    </Stack>
  ),
};

export const InButtons: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="md">
      <Button disabled>
        <Stack direction="horizontal" spacing="sm" align="center">
          <Spinner size="sm" variant="current" />
          <span>Loading...</span>
        </Stack>
      </Button>
      <Button variant="primary" disabled>
        <Stack direction="horizontal" spacing="sm" align="center">
          <Spinner size="sm" variant="white" />
          <span>Saving...</span>
        </Stack>
      </Button>
      <Button variant="danger" disabled>
        <Stack direction="horizontal" spacing="sm" align="center">
          <Spinner size="sm" variant="white" />
          <span>Deleting...</span>
        </Stack>
      </Button>
    </Stack>
  ),
};

export const PageLoading: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "200px",
        background: "#f9fafb",
        borderRadius: "8px",
      }}
    >
      <Spinner size="xl" />
      <p style={{ marginTop: "16px", color: "#6b7280" }}>Loading page...</p>
    </div>
  ),
};

export const CardLoading: Story = {
  render: () => (
    <div
      style={{
        width: "300px",
        padding: "24px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <Stack spacing="md" align="center">
        <Spinner size="lg" />
        <div style={{ textAlign: "center" }}>
          <p style={{ margin: "0 0 4px", fontWeight: 500 }}>Loading data</p>
          <p style={{ margin: 0, fontSize: "14px", color: "#6b7280" }}>
            This may take a moment...
          </p>
        </div>
      </Stack>
    </div>
  ),
};

export const InlineLoading: Story = {
  render: () => (
    <div
      style={{
        padding: "16px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <Stack spacing="md">
        <Stack direction="horizontal" justify="between" align="center">
          <span>Checking availability...</span>
          <Spinner size="sm" />
        </Stack>
        <Stack direction="horizontal" justify="between" align="center">
          <span>Verifying payment...</span>
          <Spinner size="sm" variant="secondary" />
        </Stack>
        <Stack direction="horizontal" justify="between" align="center">
          <span style={{ color: "#10b981" }}>Order confirmed ✓</span>
        </Stack>
      </Stack>
    </div>
  ),
};

export const OverlayLoading: Story = {
  render: () => (
    <div style={{ position: "relative", width: "300px" }}>
      <div
        style={{
          padding: "24px",
          background: "white",
          borderRadius: "8px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ margin: "0 0 8px" }}>User Profile</h3>
        <p style={{ margin: "0 0 16px", color: "#6b7280" }}>
          This content is being updated...
        </p>
        <Button disabled fullWidth>
          Save Changes
        </Button>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255,255,255,0.8)",
          borderRadius: "8px",
        }}
      >
        <Spinner size="lg" />
      </div>
    </div>
  ),
};

export const TableRowLoading: Story = {
  render: () => (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ background: "#f9fafb" }}>
          <th
            style={{
              padding: "12px",
              textAlign: "left",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            Name
          </th>
          <th
            style={{
              padding: "12px",
              textAlign: "left",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            Status
          </th>
          <th
            style={{
              padding: "12px",
              textAlign: "left",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            Action
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style={{ padding: "12px", borderBottom: "1px solid #e5e7eb" }}>
            John Doe
          </td>
          <td style={{ padding: "12px", borderBottom: "1px solid #e5e7eb" }}>
            Active
          </td>
          <td style={{ padding: "12px", borderBottom: "1px solid #e5e7eb" }}>
            <Button size="sm">Edit</Button>
          </td>
        </tr>
        <tr style={{ background: "#f9fafb" }}>
          <td
            colSpan={3}
            style={{
              padding: "12px",
              textAlign: "center",
              borderBottom: "1px solid #e5e7eb",
            }}
          >
            <Stack
              direction="horizontal"
              spacing="sm"
              justify="center"
              align="center"
            >
              <Spinner size="sm" />
              <span style={{ color: "#6b7280" }}>Loading more...</span>
            </Stack>
          </td>
        </tr>
      </tbody>
    </table>
  ),
};

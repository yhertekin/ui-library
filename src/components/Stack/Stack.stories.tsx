import type { Meta, StoryObj } from "@storybook/react";
import { Stack } from "./Stack";

const meta: Meta<typeof Stack> = {
  title: "Layout/Stack",
  component: Stack,
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: "select",
      options: ["vertical", "horizontal"],
      description: "Direction of the stack",
    },
    spacing: {
      control: "select",
      options: ["none", "xs", "sm", "md", "lg", "xl", "2xl"],
      description: "Space between items",
    },
    align: {
      control: "select",
      options: ["start", "center", "end", "stretch", "baseline"],
      description: "Align items on cross axis",
    },
    justify: {
      control: "select",
      options: ["start", "center", "end", "between", "around", "evenly"],
      description: "Justify items on main axis",
    },
    wrap: {
      control: "boolean",
      description: "Allow items to wrap",
    },
    reverse: {
      control: "boolean",
      description: "Reverse item order",
    },
  },
  args: {
    direction: "vertical",
    spacing: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Stack>;

// Helper component for visual items
const Box = ({
  children,
  color = "#3498db",
}: {
  children: React.ReactNode;
  color?: string;
}) => (
  <div
    style={{
      background: color,
      color: "white",
      padding: "16px 24px",
      borderRadius: "8px",
      fontWeight: 500,
    }}
  >
    {children}
  </div>
);

export const Vertical: Story = {
  render: (args) => (
    <Stack {...args}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Stack>
  ),
};

export const Horizontal: Story = {
  args: { direction: "horizontal" },
  render: (args) => (
    <Stack {...args}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Stack>
  ),
};

export const SpacingVariants: Story = {
  render: () => (
    <Stack spacing="xl">
      {(["none", "xs", "sm", "md", "lg", "xl", "2xl"] as const).map(
        (spacing) => (
          <div key={spacing}>
            <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
              spacing="{spacing}"
            </p>
            <Stack direction="horizontal" spacing={spacing}>
              <Box color="#6366f1">A</Box>
              <Box color="#6366f1">B</Box>
              <Box color="#6366f1">C</Box>
            </Stack>
          </div>
        ),
      )}
    </Stack>
  ),
};

export const AlignItems: Story = {
  render: () => (
    <Stack spacing="lg">
      {(["start", "center", "end", "stretch"] as const).map((align) => (
        <div key={align}>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>align="{align}"</p>
          <Stack
            direction="horizontal"
            spacing="md"
            align={align}
            style={{
              background: "#f3f4f6",
              padding: "16px",
              borderRadius: "8px",
              minHeight: "100px",
            }}
          >
            <Box color="#10b981">Short</Box>
            <Box color="#10b981">
              Medium
              <br />
              Height
            </Box>
            <Box color="#10b981">
              Tall
              <br />
              Item
              <br />
              Here
            </Box>
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};

/** Justify content */
export const JustifyContent: Story = {
  render: () => (
    <Stack spacing="lg">
      {(["start", "center", "end", "between", "around", "evenly"] as const).map(
        (justify) => (
          <div key={justify}>
            <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
              justify="{justify}"
            </p>
            <Stack
              direction="horizontal"
              spacing="md"
              justify={justify}
              style={{
                background: "#f3f4f6",
                padding: "16px",
                borderRadius: "8px",
              }}
            >
              <Box color="#f59e0b">A</Box>
              <Box color="#f59e0b">B</Box>
              <Box color="#f59e0b">C</Box>
            </Stack>
          </div>
        ),
      )}
    </Stack>
  ),
};

export const Wrapping: Story = {
  render: () => (
    <Stack
      direction="horizontal"
      spacing="md"
      wrap
      style={{
        maxWidth: "400px",
        background: "#f3f4f6",
        padding: "16px",
        borderRadius: "8px",
      }}
    >
      {Array.from({ length: 8 }, (_, i) => (
        <Box key={i} color="#8b5cf6">
          Item {i + 1}
        </Box>
      ))}
    </Stack>
  ),
};

export const Reversed: Story = {
  render: () => (
    <Stack spacing="lg">
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Normal order</p>
        <Stack direction="horizontal" spacing="md">
          <Box color="#ef4444">1</Box>
          <Box color="#f59e0b">2</Box>
          <Box color="#10b981">3</Box>
        </Stack>
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Reversed</p>
        <Stack direction="horizontal" spacing="md" reverse>
          <Box color="#ef4444">1</Box>
          <Box color="#f59e0b">2</Box>
          <Box color="#10b981">3</Box>
        </Stack>
      </div>
    </Stack>
  ),
};

/** Form layout */
export const FormLayout: Story = {
  render: () => (
    <Stack spacing="lg" style={{ maxWidth: "400px" }}>
      <Stack spacing="xs">
        <label style={{ fontWeight: 500 }}>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          style={{
            padding: "8px 12px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
          }}
        />
      </Stack>
      <Stack spacing="xs">
        <label style={{ fontWeight: 500 }}>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          style={{
            padding: "8px 12px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
          }}
        />
      </Stack>
      <Stack spacing="xs">
        <label style={{ fontWeight: 500 }}>Message</label>
        <textarea
          placeholder="Enter your message"
          rows={4}
          style={{
            padding: "8px 12px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            resize: "vertical",
          }}
        />
      </Stack>
      <Stack direction="horizontal" spacing="md" justify="end">
        <button
          style={{
            padding: "8px 16px",
            background: "white",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
        <button
          style={{
            padding: "8px 16px",
            background: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </Stack>
    </Stack>
  ),
};

/** Card with actions */
export const CardWithActions: Story = {
  render: () => (
    <div
      style={{
        maxWidth: "350px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "150px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      />
      <Stack spacing="md" style={{ padding: "20px" }}>
        <Stack spacing="xs">
          <h3 style={{ margin: 0 }}>Card Title</h3>
          <p style={{ margin: 0, color: "#6b7280" }}>
            A brief description of the card content goes here.
          </p>
        </Stack>
        <Stack direction="horizontal" spacing="sm" justify="end">
          <button
            style={{
              padding: "8px 16px",
              background: "transparent",
              border: "none",
              color: "#6b7280",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            style={{
              padding: "8px 16px",
              background: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Action
          </button>
        </Stack>
      </Stack>
    </div>
  ),
};

/** Navigation bar */
export const NavigationBar: Story = {
  render: () => (
    <Stack
      direction="horizontal"
      spacing="lg"
      align="center"
      justify="between"
      style={{
        background: "#1f2937",
        padding: "16px 24px",
        borderRadius: "8px",
        color: "white",
      }}
    >
      <span style={{ fontWeight: "bold", fontSize: "20px" }}>Logo</span>
      <Stack direction="horizontal" spacing="lg" as="nav">
        <a href="#" style={{ color: "white", textDecoration: "none" }}>
          Home
        </a>
        <a href="#" style={{ color: "#9ca3af", textDecoration: "none" }}>
          Products
        </a>
        <a href="#" style={{ color: "#9ca3af", textDecoration: "none" }}>
          About
        </a>
        <a href="#" style={{ color: "#9ca3af", textDecoration: "none" }}>
          Contact
        </a>
      </Stack>
      <Stack direction="horizontal" spacing="sm">
        <button
          style={{
            padding: "8px 16px",
            background: "transparent",
            border: "1px solid white",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
        <button
          style={{
            padding: "8px 16px",
            background: "#3498db",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Sign Up
        </button>
      </Stack>
    </Stack>
  ),
};

/** Centered content */
export const CenteredContent: Story = {
  render: () => (
    <Stack
      align="center"
      justify="center"
      spacing="md"
      style={{
        height: "300px",
        background: "#f3f4f6",
        borderRadius: "8px",
      }}
    >
      <div style={{ fontSize: "48px" }}>🎉</div>
      <h2 style={{ margin: 0 }}>Welcome!</h2>
      <p style={{ margin: 0, color: "#6b7280" }}>
        You've successfully signed up.
      </p>
      <button
        style={{
          padding: "12px 24px",
          background: "#3498db",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "8px",
        }}
      >
        Get Started
      </button>
    </Stack>
  ),
};

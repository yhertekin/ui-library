import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "./Flex";

const meta: Meta<typeof Flex> = {
  title: "Layout/Flex",
  component: Flex,
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: "select",
      options: ["row", "row-reverse", "column", "column-reverse"],
      description: "Flex direction",
    },
    wrap: {
      control: "select",
      options: ["nowrap", "wrap", "wrap-reverse"],
      description: "Flex wrap behavior",
    },
    align: {
      control: "select",
      options: ["start", "center", "end", "stretch", "baseline"],
      description: "Align items on cross axis",
    },
    justify: {
      control: "select",
      options: ["start", "center", "end", "between", "around", "evenly"],
      description: "Justify content on main axis",
    },
    gap: {
      control: "select",
      options: ["none", "xs", "sm", "md", "lg", "xl", "2xl"],
      description: "Gap between items",
    },
    inline: {
      control: "boolean",
      description: "Use inline-flex",
    },
  },
  args: {
    direction: "row",
    wrap: "nowrap",
    gap: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Flex>;

// Helper component for visual items
const Box = ({
  children,
  color = "#3498db",
  size,
}: {
  children: React.ReactNode;
  color?: string;
  size?: string;
}) => (
  <div
    style={{
      background: color,
      color: "white",
      padding: size === "sm" ? "8px 16px" : "16px 24px",
      borderRadius: "8px",
      fontWeight: 500,
    }}
  >
    {children}
  </div>
);

/** Default row layout */
export const Default: Story = {
  render: (args) => (
    <Flex {...args}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Flex>
  ),
};

/** Column layout */
export const Column: Story = {
  args: { direction: "column" },
  render: (args) => (
    <Flex {...args}>
      <Box>Item 1</Box>
      <Box>Item 2</Box>
      <Box>Item 3</Box>
    </Flex>
  ),
};

/** All directions */
export const Directions: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {(["row", "row-reverse", "column", "column-reverse"] as const).map(
        (direction) => (
          <div key={direction}>
            <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
              direction="{direction}"
            </p>
            <Flex direction={direction} gap="md">
              <Box color="#ef4444">1</Box>
              <Box color="#f59e0b">2</Box>
              <Box color="#10b981">3</Box>
            </Flex>
          </div>
        ),
      )}
    </div>
  ),
};

/** Wrapping items */
export const Wrapping: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
          wrap="nowrap" (default)
        </p>
        <Flex
          wrap="nowrap"
          gap="md"
          style={{
            maxWidth: "300px",
            background: "#f3f4f6",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <Box key={i} size="sm">
              {i + 1}
            </Box>
          ))}
        </Flex>
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>wrap="wrap"</p>
        <Flex
          wrap="wrap"
          gap="md"
          style={{
            maxWidth: "300px",
            background: "#f3f4f6",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <Box key={i} size="sm">
              {i + 1}
            </Box>
          ))}
        </Flex>
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
          wrap="wrap-reverse"
        </p>
        <Flex
          wrap="wrap-reverse"
          gap="md"
          style={{
            maxWidth: "300px",
            background: "#f3f4f6",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <Box key={i} size="sm">
              {i + 1}
            </Box>
          ))}
        </Flex>
      </div>
    </div>
  ),
};

/** Align items */
export const AlignItems: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {(["start", "center", "end", "stretch", "baseline"] as const).map(
        (align) => (
          <div key={align}>
            <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
              align="{align}"
            </p>
            <Flex
              align={align}
              gap="md"
              style={{
                background: "#f3f4f6",
                padding: "16px",
                borderRadius: "8px",
                minHeight: "100px",
              }}
            >
              <Box color="#8b5cf6">Short</Box>
              <Box color="#8b5cf6">
                Medium
                <br />
                Height
              </Box>
              <Box color="#8b5cf6">
                Tall
                <br />
                Item
                <br />
                Here
              </Box>
            </Flex>
          </div>
        ),
      )}
    </div>
  ),
};

/** Justify content */
export const JustifyContent: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {(["start", "center", "end", "between", "around", "evenly"] as const).map(
        (justify) => (
          <div key={justify}>
            <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
              justify="{justify}"
            </p>
            <Flex
              justify={justify}
              gap="md"
              style={{
                background: "#f3f4f6",
                padding: "16px",
                borderRadius: "8px",
              }}
            >
              <Box color="#ec4899">A</Box>
              <Box color="#ec4899">B</Box>
              <Box color="#ec4899">C</Box>
            </Flex>
          </div>
        ),
      )}
    </div>
  ),
};

/** Gap sizes */
export const GapSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {(["none", "xs", "sm", "md", "lg", "xl", "2xl"] as const).map((gap) => (
        <div key={gap}>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>gap="{gap}"</p>
          <Flex gap={gap}>
            <Box color="#06b6d4">1</Box>
            <Box color="#06b6d4">2</Box>
            <Box color="#06b6d4">3</Box>
          </Flex>
        </div>
      ))}
    </div>
  ),
};

/** Inline flex */
export const Inline: Story = {
  render: () => (
    <div>
      <p style={{ margin: "0 0 8px" }}>
        Text before
        <Flex inline gap="xs" align="center" style={{ margin: "0 8px" }}>
          <Box size="sm" color="#f59e0b">
            Inline
          </Box>
          <Box size="sm" color="#f59e0b">
            Flex
          </Box>
        </Flex>
        text after
      </p>
    </div>
  ),
};

/** Header with logo and nav */
export const HeaderLayout: Story = {
  render: () => (
    <Flex
      justify="between"
      align="center"
      gap="lg"
      style={{
        background: "#1f2937",
        padding: "16px 24px",
        borderRadius: "8px",
        color: "white",
      }}
    >
      <span style={{ fontWeight: "bold", fontSize: "20px" }}>Logo</span>

      <Flex as="nav" gap="lg">
        <a href="#" style={{ color: "white", textDecoration: "none" }}>
          Home
        </a>
        <a href="#" style={{ color: "#9ca3af", textDecoration: "none" }}>
          Products
        </a>
        <a href="#" style={{ color: "#9ca3af", textDecoration: "none" }}>
          About
        </a>
      </Flex>

      <Flex gap="sm">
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
      </Flex>
    </Flex>
  ),
};

/** Card footer actions */
export const CardFooter: Story = {
  render: () => (
    <div
      style={{
        maxWidth: "400px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "20px" }}>
        <h3 style={{ margin: "0 0 8px" }}>Card Title</h3>
        <p style={{ margin: 0, color: "#6b7280" }}>
          Some content for the card goes here.
        </p>
      </div>
      <Flex
        justify="between"
        align="center"
        style={{
          padding: "12px 20px",
          borderTop: "1px solid #e5e7eb",
          background: "#f9fafb",
        }}
      >
        <span style={{ fontSize: "14px", color: "#6b7280" }}>
          Updated 2 hours ago
        </span>
        <Flex gap="sm">
          <button
            style={{
              padding: "6px 12px",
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
              padding: "6px 12px",
              background: "#3498db",
              border: "none",
              color: "white",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Save
          </button>
        </Flex>
      </Flex>
    </div>
  ),
};

/** Centered content */
export const CenteredContent: Story = {
  render: () => (
    <Flex
      align="center"
      justify="center"
      direction="column"
      gap="md"
      style={{
        height: "300px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "8px",
        color: "white",
      }}
    >
      <div style={{ fontSize: "48px" }}>🎉</div>
      <h2 style={{ margin: 0 }}>Congratulations!</h2>
      <p style={{ margin: 0, opacity: 0.9 }}>You've completed the setup.</p>
    </Flex>
  ),
};

/** Tag list */
export const TagList: Story = {
  render: () => (
    <Flex wrap="wrap" gap="sm">
      {[
        "React",
        "TypeScript",
        "SCSS",
        "Vite",
        "Storybook",
        "Testing",
        "Components",
      ].map((tag) => (
        <span
          key={tag}
          style={{
            padding: "4px 12px",
            background: "#e0f2fe",
            color: "#0369a1",
            borderRadius: "9999px",
            fontSize: "14px",
          }}
        >
          {tag}
        </span>
      ))}
    </Flex>
  ),
};

/** Media object */
export const MediaObject: Story = {
  render: () => (
    <Flex gap="md" align="start">
      <div
        style={{
          width: "48px",
          height: "48px",
          background: "#3498db",
          borderRadius: "50%",
          flexShrink: 0,
        }}
      />
      <Flex direction="column" gap="xs">
        <strong>John Doe</strong>
        <p style={{ margin: 0, color: "#6b7280" }}>
          This is a media object pattern commonly used for comments, user cards,
          and similar layouts where you have an image alongside text content.
        </p>
      </Flex>
    </Flex>
  ),
};

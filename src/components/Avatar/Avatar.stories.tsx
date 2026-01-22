import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./Avatar";
import { Stack } from "../Stack";

const meta: Meta<typeof Avatar> = {
  title: "Data Display/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "xxl"],
      description: "Size of the avatar",
    },
    shape: {
      control: "select",
      options: ["circle", "square"],
      description: "Shape of the avatar",
    },
    status: {
      control: "select",
      options: [undefined, "online", "offline", "away", "busy"],
      description: "Status indicator",
    },
    bordered: {
      control: "boolean",
      description: "Show border",
    },
  },
  args: {
    size: "md",
    shape: "circle",
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

// Sample image URLs
const sampleImages = [
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
];

export const WithImage: Story = {
  args: {
    src: sampleImages[0],
    alt: "John Doe",
  },
};

/** Avatar with initials */
export const WithInitials: Story = {
  args: {
    name: "John Doe",
  },
};

/** Avatar with fallback */
export const WithFallback: Story = {
  args: {},
};

// ===================
// SIZES
// ===================

/** All sizes */
export const Sizes: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="md" align="center">
      <Avatar size="xs" name="XS" />
      <Avatar size="sm" name="SM" />
      <Avatar size="md" name="MD" />
      <Avatar size="lg" name="LG" />
      <Avatar size="xl" name="XL" />
      <Avatar size="xxl" name="XXL" />
    </Stack>
  ),
};

/** Sizes with images */
export const SizesWithImages: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="md" align="center">
      <Avatar size="xs" src={sampleImages[0]} />
      <Avatar size="sm" src={sampleImages[0]} />
      <Avatar size="md" src={sampleImages[0]} />
      <Avatar size="lg" src={sampleImages[0]} />
      <Avatar size="xl" src={sampleImages[0]} />
      <Avatar size="xxl" src={sampleImages[0]} />
    </Stack>
  ),
};

// ===================
// SHAPES
// ===================

/** Circle vs Square */
export const Shapes: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="lg">
      <Stack spacing="sm" align="center">
        <Avatar shape="circle" src={sampleImages[0]} size="lg" />
        <span style={{ fontSize: "14px", color: "#6b7280" }}>Circle</span>
      </Stack>
      <Stack spacing="sm" align="center">
        <Avatar shape="square" src={sampleImages[0]} size="lg" />
        <span style={{ fontSize: "14px", color: "#6b7280" }}>Square</span>
      </Stack>
    </Stack>
  ),
};

// ===================
// STATUS INDICATORS
// ===================

/** Status indicators */
export const StatusIndicators: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="lg">
      <Stack spacing="sm" align="center">
        <Avatar src={sampleImages[0]} status="online" size="lg" />
        <span style={{ fontSize: "14px", color: "#6b7280" }}>Online</span>
      </Stack>
      <Stack spacing="sm" align="center">
        <Avatar src={sampleImages[1]} status="away" size="lg" />
        <span style={{ fontSize: "14px", color: "#6b7280" }}>Away</span>
      </Stack>
      <Stack spacing="sm" align="center">
        <Avatar src={sampleImages[2]} status="busy" size="lg" />
        <span style={{ fontSize: "14px", color: "#6b7280" }}>Busy</span>
      </Stack>
      <Stack spacing="sm" align="center">
        <Avatar src={sampleImages[3]} status="offline" size="lg" />
        <span style={{ fontSize: "14px", color: "#6b7280" }}>Offline</span>
      </Stack>
    </Stack>
  ),
};

// ===================
// INITIALS COLORS
// ===================

/** Initials with auto-generated colors */
export const InitialsColors: Story = {
  render: () => (
    <Stack direction="horizontal" spacing="sm" wrap>
      <Avatar name="Alice Brown" size="lg" />
      <Avatar name="Bob Smith" size="lg" />
      <Avatar name="Carol White" size="lg" />
      <Avatar name="David Lee" size="lg" />
      <Avatar name="Emma Wilson" size="lg" />
      <Avatar name="Frank Miller" size="lg" />
      <Avatar name="Grace Taylor" size="lg" />
      <Avatar name="Henry Davis" size="lg" />
    </Stack>
  ),
};

// ===================
// BORDERED
// ===================

/** Bordered avatars */
export const Bordered: Story = {
  render: () => (
    <div
      style={{ background: "#f3f4f6", padding: "24px", borderRadius: "8px" }}
    >
      <Stack direction="horizontal" spacing="md">
        <Avatar src={sampleImages[0]} bordered size="lg" />
        <Avatar name="John Doe" bordered size="lg" />
        <Avatar bordered size="lg" />
      </Stack>
    </div>
  ),
};

// ===================
// AVATAR GROUP
// ===================

/** Avatar group */
export const Group: Story = {
  render: () => (
    <Avatar.Group>
      <Avatar src={sampleImages[0]} />
      <Avatar src={sampleImages[1]} />
      <Avatar src={sampleImages[2]} />
      <Avatar src={sampleImages[3]} />
    </Avatar.Group>
  ),
};

/** Avatar group with max */
export const GroupWithMax: Story = {
  render: () => (
    <Stack spacing="lg">
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>max={3}</p>
        <Avatar.Group max={3}>
          <Avatar src={sampleImages[0]} />
          <Avatar src={sampleImages[1]} />
          <Avatar src={sampleImages[2]} />
          <Avatar src={sampleImages[3]} />
          <Avatar name="Extra User" />
        </Avatar.Group>
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>max={2}</p>
        <Avatar.Group max={2}>
          <Avatar src={sampleImages[0]} />
          <Avatar src={sampleImages[1]} />
          <Avatar src={sampleImages[2]} />
          <Avatar src={sampleImages[3]} />
          <Avatar name="Extra User" />
        </Avatar.Group>
      </div>
    </Stack>
  ),
};

/** Avatar group sizes */
export const GroupSizes: Story = {
  render: () => (
    <Stack spacing="lg">
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>size="sm"</p>
        <Avatar.Group size="sm">
          <Avatar src={sampleImages[0]} />
          <Avatar src={sampleImages[1]} />
          <Avatar src={sampleImages[2]} />
        </Avatar.Group>
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>size="md"</p>
        <Avatar.Group size="md">
          <Avatar src={sampleImages[0]} />
          <Avatar src={sampleImages[1]} />
          <Avatar src={sampleImages[2]} />
        </Avatar.Group>
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>size="lg"</p>
        <Avatar.Group size="lg">
          <Avatar src={sampleImages[0]} />
          <Avatar src={sampleImages[1]} />
          <Avatar src={sampleImages[2]} />
        </Avatar.Group>
      </div>
    </Stack>
  ),
};

// ===================
// REAL-WORLD EXAMPLES
// ===================

/** User card */
export const UserCard: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "16px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        maxWidth: "300px",
      }}
    >
      <Avatar src={sampleImages[0]} size="lg" status="online" />
      <div>
        <p style={{ margin: 0, fontWeight: 600 }}>John Doe</p>
        <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#6b7280" }}>
          Product Designer
        </p>
      </div>
    </div>
  ),
};

/** Comment thread */
export const CommentThread: Story = {
  render: () => (
    <Stack spacing="md" style={{ maxWidth: "400px" }}>
      {[
        {
          name: "Alice Brown",
          time: "2 hours ago",
          text: "This looks great! Love the design.",
        },
        {
          name: "Bob Smith",
          time: "1 hour ago",
          text: "Agreed, the colors work really well together.",
        },
        {
          name: "Carol White",
          time: "30 min ago",
          text: "Can we add more contrast to the buttons?",
        },
      ].map((comment, i) => (
        <div key={i} style={{ display: "flex", gap: "12px" }}>
          <Avatar name={comment.name} size="sm" />
          <div style={{ flex: 1 }}>
            <div
              style={{ display: "flex", alignItems: "baseline", gap: "8px" }}
            >
              <span style={{ fontWeight: 600, fontSize: "14px" }}>
                {comment.name}
              </span>
              <span style={{ fontSize: "12px", color: "#9ca3af" }}>
                {comment.time}
              </span>
            </div>
            <p
              style={{ margin: "4px 0 0", fontSize: "14px", color: "#374151" }}
            >
              {comment.text}
            </p>
          </div>
        </div>
      ))}
    </Stack>
  ),
};

/** Team members */
export const TeamMembers: Story = {
  render: () => (
    <div
      style={{
        padding: "20px",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        maxWidth: "300px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <h3 style={{ margin: 0 }}>Team Members</h3>
        <span style={{ fontSize: "14px", color: "#6b7280" }}>8 members</span>
      </div>
      <Avatar.Group max={5} size="md">
        <Avatar src={sampleImages[0]} />
        <Avatar src={sampleImages[1]} />
        <Avatar src={sampleImages[2]} />
        <Avatar src={sampleImages[3]} />
        <Avatar name="Extra 1" />
        <Avatar name="Extra 2" />
        <Avatar name="Extra 3" />
        <Avatar name="Extra 4" />
      </Avatar.Group>
    </div>
  ),
};

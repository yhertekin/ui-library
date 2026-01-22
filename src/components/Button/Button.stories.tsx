import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

/**
 * The Button component is used to trigger actions or events.
 * It supports multiple variants, sizes, and states.
 */
const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "danger"],
      description: "The visual style of the button",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "The size of the button",
    },
    isLoading: {
      control: "boolean",
      description: "Shows a loading spinner",
    },
    fullWidth: {
      control: "boolean",
      description: "Makes the button full width",
    },
    disabled: {
      control: "boolean",
      description: "Disables the button",
    },
    children: {
      control: "text",
      description: "Button content",
    },
  },
  args: {
    children: "Button",
    variant: "primary",
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ===================
// BASIC EXAMPLES
// ===================

/** Default primary button */
export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Primary Button",
  },
};

/** Secondary button for less prominent actions */
export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary Button",
  },
};

/** Outline button with border only */
export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline Button",
  },
};

/** Ghost button with no background */
export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Ghost Button",
  },
};

/** Danger button for destructive actions */
export const Danger: Story = {
  args: {
    variant: "danger",
    children: "Delete Item",
  },
};

// ===================
// SIZES
// ===================

/** Small button */
export const Small: Story = {
  args: {
    size: "sm",
    children: "Small Button",
  },
};

/** Medium button (default) */
export const Medium: Story = {
  args: {
    size: "md",
    children: "Medium Button",
  },
};

/** Large button */
export const Large: Story = {
  args: {
    size: "lg",
    children: "Large Button",
  },
};

// ===================
// STATES
// ===================

/** Disabled button */
export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Disabled Button",
  },
};

/** Loading state with spinner */
export const Loading: Story = {
  args: {
    isLoading: true,
    children: "Saving...",
  },
};

/** Full width button */
export const FullWidth: Story = {
  args: {
    fullWidth: true,
    children: "Full Width Button",
  },
};

// ===================
// WITH ICONS
// ===================

/** Button with left icon */
export const WithLeftIcon: Story = {
  args: {
    leftIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
    children: "Add Item",
  },
};

/** Button with right icon */
export const WithRightIcon: Story = {
  args: {
    rightIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
    children: "Next Step",
  },
};

/** Button with both icons */
export const WithBothIcons: Story = {
  args: {
    leftIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
      </svg>
    ),
    rightIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
    children: "Upload & Continue",
  },
};

// ===================
// ALL VARIANTS SHOWCASE
// ===================

/** All button variants side by side */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};

/** All button sizes side by side */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

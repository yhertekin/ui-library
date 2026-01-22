import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "The size of the input",
    },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "tel", "url"],
      description: "The input type",
    },
    disabled: {
      control: "boolean",
      description: "Disables the input",
    },
    fullWidth: {
      control: "boolean",
      description: "Makes the input full width",
    },
    label: {
      control: "text",
      description: "Label text above the input",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    helperText: {
      control: "text",
      description: "Helper text below the input",
    },
    error: {
      control: "text",
      description: "Error message (shows error state)",
    },
  },
  args: {
    placeholder: "Enter text...",
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

/** Default input */
export const Default: Story = {
  args: {
    placeholder: "Enter text...",
  },
};

/** Input with label */
export const WithLabel: Story = {
  args: {
    label: "Email Address",
    placeholder: "you@example.com",
    type: "email",
  },
};

/** Input with helper text */
export const WithHelperText: Story = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    helperText: "Must be at least 8 characters",
  },
};

/** Input with error state */
export const WithError: Story = {
  args: {
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
    defaultValue: "invalid-email",
    error: "Please enter a valid email address",
  },
};

/** Small input */
export const Small: Story = {
  args: {
    size: "sm",
    placeholder: "Small input",
  },
};

/** Medium input (default) */
export const Medium: Story = {
  args: {
    size: "md",
    placeholder: "Medium input",
  },
};

/** Large input */
export const Large: Story = {
  args: {
    size: "lg",
    placeholder: "Large input",
  },
};

/** Email input */
export const Email: Story = {
  args: {
    type: "email",
    label: "Email",
    placeholder: "you@example.com",
  },
};

/** Password input */
export const Password: Story = {
  args: {
    type: "password",
    label: "Password",
    placeholder: "Enter password",
  },
};

/** Number input */
export const Number: Story = {
  args: {
    type: "number",
    label: "Quantity",
    placeholder: "0",
  },
};

/** Search input */
export const Search: Story = {
  args: {
    type: "search",
    placeholder: "Search...",
    leftIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
};

/** Disabled input */
export const Disabled: Story = {
  args: {
    label: "Disabled Input",
    placeholder: "Cannot edit",
    disabled: true,
  },
};

/** Full width input */
export const FullWidth: Story = {
  args: {
    label: "Full Width",
    placeholder: "This input takes full width",
    fullWidth: true,
  },
};

/** Input with left icon */
export const WithLeftIcon: Story = {
  args: {
    placeholder: "Search...",
    leftIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
};

/** Input with right icon */
export const WithRightIcon: Story = {
  args: {
    placeholder: "Enter amount",
    rightIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
};

/** Input with both icons */
export const WithBothIcons: Story = {
  args: {
    placeholder: "Search users...",
    leftIcon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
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
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
};

/** All input sizes side by side */
export const AllSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        maxWidth: "300px",
      }}
    >
      <Input size="sm" placeholder="Small" label="Small" />
      <Input size="md" placeholder="Medium" label="Medium" />
      <Input size="lg" placeholder="Large" label="Large" />
    </div>
  ),
};

/** Example form with multiple inputs */
export const FormExample: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        maxWidth: "400px",
      }}
    >
      <Input label="Full Name" placeholder="John Doe" fullWidth />
      <Input
        label="Email"
        type="email"
        placeholder="john@example.com"
        fullWidth
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        helperText="Must be at least 8 characters"
        fullWidth
      />
      <Input
        label="Confirm Password"
        type="password"
        placeholder="Confirm password"
        error="Passwords do not match"
        fullWidth
      />
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./Textarea";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  argTypes: {
    resize: {
      control: "select",
      options: ["none", "vertical", "horizontal", "both"],
      description: "Resize behavior",
    },
    disabled: {
      control: "boolean",
      description: "Disables the textarea",
    },
    fullWidth: {
      control: "boolean",
      description: "Makes the textarea full width",
    },
    autoGrow: {
      control: "boolean",
      description: "Auto-grow to fit content",
    },
    showCount: {
      control: "boolean",
      description: "Show character count",
    },
    maxLength: {
      control: "number",
      description: "Maximum character count",
    },
    minRows: {
      control: "number",
      description: "Minimum rows (for autoGrow)",
    },
    maxRows: {
      control: "number",
      description: "Maximum rows (for autoGrow)",
    },
  },
  args: {
    placeholder: "Enter text...",
    resize: "vertical",
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    placeholder: "Enter your message...",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Description",
    placeholder: "Enter a description...",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Bio",
    placeholder: "Tell us about yourself...",
    helperText: "Write a short bio for your profile",
  },
};

export const WithError: Story = {
  args: {
    label: "Message",
    placeholder: "Enter your message...",
    error: "Message is required",
  },
};

export const WithCharacterCount: Story = {
  args: {
    label: "Tweet",
    placeholder: "What's happening?",
    showCount: true,
  },
};

export const WithMaxLength: Story = {
  args: {
    label: "Tweet",
    placeholder: "What's happening?",
    maxLength: 280,
    helperText: "Maximum 280 characters",
  },
};

export const AtCharacterLimit: Story = {
  args: {
    label: "Short Answer",
    maxLength: 50,
    defaultValue: "This text is exactly at the fifty character limit!",
  },
};

export const ResizeNone: Story = {
  args: {
    label: "Fixed Size",
    placeholder: "Cannot resize this textarea",
    resize: "none",
  },
};

export const ResizeVertical: Story = {
  args: {
    label: "Vertical Resize",
    placeholder: "Can only resize vertically",
    resize: "vertical",
  },
};

export const ResizeHorizontal: Story = {
  args: {
    label: "Horizontal Resize",
    placeholder: "Can only resize horizontally",
    resize: "horizontal",
  },
};

export const ResizeBoth: Story = {
  args: {
    label: "Free Resize",
    placeholder: "Can resize in both directions",
    resize: "both",
  },
};

export const AutoGrow: Story = {
  args: {
    label: "Auto-growing Textarea",
    placeholder: "Start typing and watch me grow...",
    autoGrow: true,
    minRows: 2,
    maxRows: 8,
    helperText: "This textarea grows as you type (min 2 rows, max 8 rows)",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    placeholder: "Cannot edit",
    disabled: true,
    defaultValue: "This textarea is disabled",
  },
};

export const FullWidth: Story = {
  args: {
    label: "Full Width",
    placeholder: "This textarea takes full width",
    fullWidth: true,
  },
};

export const ContactForm: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        maxWidth: "500px",
      }}
    >
      <Textarea
        label="Subject"
        placeholder="What is this about?"
        rows={1}
        resize="none"
        fullWidth
      />
      <Textarea
        label="Message"
        placeholder="Write your message here..."
        minRows={4}
        maxLength={1000}
        helperText="Be as detailed as possible"
        fullWidth
      />
      <Textarea
        label="Additional Notes"
        placeholder="Any other information (optional)"
        autoGrow
        minRows={2}
        maxRows={6}
        showCount
        fullWidth
      />
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Checkbox, CheckboxGroup } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the checkbox",
    },
    disabled: {
      control: "boolean",
      description: "Disables the checkbox",
    },
    indeterminate: {
      control: "boolean",
      description: "Shows indeterminate state",
    },
  },
  args: {
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

/** Default checkbox */
export const Default: Story = {
  args: {
    label: "Accept terms and conditions",
  },
};

/** Checkbox with helper text */
export const WithHelperText: Story = {
  args: {
    label: "Subscribe to newsletter",
    helperText: "We will send you weekly updates",
  },
};

/** Checkbox with error */
export const WithError: Story = {
  args: {
    label: "Accept terms",
    error: "You must accept the terms to continue",
  },
};

/** Checked checkbox */
export const Checked: Story = {
  args: {
    label: "Checked option",
    defaultChecked: true,
  },
};

/** Disabled checkbox */
export const Disabled: Story = {
  args: {
    label: "Disabled option",
    disabled: true,
  },
};

/** Disabled and checked */
export const DisabledChecked: Story = {
  args: {
    label: "Disabled checked option",
    disabled: true,
    defaultChecked: true,
  },
};

/** Indeterminate state */
export const Indeterminate: Story = {
  args: {
    label: "Select all",
    indeterminate: true,
  },
};

/** Small checkbox */
export const Small: Story = {
  args: {
    label: "Small checkbox",
    size: "sm",
  },
};

/** Medium checkbox (default) */
export const Medium: Story = {
  args: {
    label: "Medium checkbox",
    size: "md",
  },
};

/** Large checkbox */
export const Large: Story = {
  args: {
    label: "Large checkbox",
    size: "lg",
  },
};

/** All sizes */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Checkbox size="sm" label="Small checkbox" />
      <Checkbox size="md" label="Medium checkbox" />
      <Checkbox size="lg" label="Large checkbox" />
    </div>
  ),
};

/** Vertical checkbox group */
export const GroupVertical: Story = {
  render: () => (
    <CheckboxGroup label="Select your interests" direction="vertical">
      <Checkbox label="Technology" />
      <Checkbox label="Design" />
      <Checkbox label="Business" />
      <Checkbox label="Marketing" />
    </CheckboxGroup>
  ),
};

/** Horizontal checkbox group */
export const GroupHorizontal: Story = {
  render: () => (
    <CheckboxGroup label="Select size" direction="horizontal">
      <Checkbox label="S" />
      <Checkbox label="M" />
      <Checkbox label="L" />
      <Checkbox label="XL" />
    </CheckboxGroup>
  ),
};

/** Group with helper text */
export const GroupWithHelper: Story = {
  render: () => (
    <CheckboxGroup
      label="Notification preferences"
      helperText="Choose how you want to be notified"
      direction="vertical"
    >
      <Checkbox label="Email notifications" />
      <Checkbox label="Push notifications" />
      <Checkbox label="SMS notifications" />
    </CheckboxGroup>
  ),
};

/** Group with error */
export const GroupWithError: Story = {
  render: () => (
    <CheckboxGroup
      label="Required selection"
      error="Please select at least one option"
      direction="vertical"
    >
      <Checkbox label="Option 1" />
      <Checkbox label="Option 2" />
      <Checkbox label="Option 3" />
    </CheckboxGroup>
  ),
};

/** Controlled checkbox */
export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <div>
        <Checkbox
          label={`Checkbox is ${checked ? "checked" : "unchecked"}`}
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
      </div>
    );
  },
};

/** Select all with indeterminate */
export const SelectAllExample: Story = {
  render: () => {
    const [items, setItems] = useState([
      { id: 1, label: "Item 1", checked: false },
      { id: 2, label: "Item 2", checked: true },
      { id: 3, label: "Item 3", checked: false },
    ]);

    const allChecked = items.every((item) => item.checked);
    const someChecked = items.some((item) => item.checked);
    const indeterminate = someChecked && !allChecked;

    const handleSelectAll = () => {
      setItems(items.map((item) => ({ ...item, checked: !allChecked })));
    };

    const handleItemChange = (id: number) => {
      setItems(
        items.map((item) =>
          item.id === id ? { ...item, checked: !item.checked } : item,
        ),
      );
    };

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Checkbox
          label="Select all"
          checked={allChecked}
          indeterminate={indeterminate}
          onChange={handleSelectAll}
        />
        <div
          style={{
            marginLeft: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {items.map((item) => (
            <Checkbox
              key={item.id}
              label={item.label}
              checked={item.checked}
              onChange={() => handleItemChange(item.id)}
            />
          ))}
        </div>
      </div>
    );
  },
};

/** Form example */
export const FormExample: Story = {
  render: () => (
    <div style={{ maxWidth: "400px" }}>
      <CheckboxGroup label="Account settings" direction="vertical">
        <Checkbox label="Enable two-factor authentication" defaultChecked />
        <Checkbox label="Send me security alerts" defaultChecked />
        <Checkbox label="Allow login from new devices" />
      </CheckboxGroup>

      <div style={{ marginTop: "24px" }}>
        <CheckboxGroup label="Email preferences" direction="vertical">
          <Checkbox label="Product updates" />
          <Checkbox label="Weekly newsletter" />
          <Checkbox label="Promotional offers" />
        </CheckboxGroup>
      </div>

      <div style={{ marginTop: "24px" }}>
        <Checkbox
          label="I agree to the Terms of Service and Privacy Policy"
          error="You must agree to continue"
        />
      </div>
    </div>
  ),
};

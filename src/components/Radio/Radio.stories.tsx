import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Radio, RadioGroup } from "./Radio";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the radio",
    },
    disabled: {
      control: "boolean",
      description: "Disables the radio",
    },
  },
  args: {
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Radio>;

export const Default: Story = {
  args: {
    label: "Option",
    name: "default",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Premium Plan",
    helperText: "Best for growing businesses",
    name: "plan",
  },
};

export const Checked: Story = {
  args: {
    label: "Selected option",
    name: "checked",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled option",
    name: "disabled",
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "Disabled selected",
    name: "disabled-checked",
    disabled: true,
    defaultChecked: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Radio size="sm" label="Small radio" name="sizes" value="sm" />
      <Radio size="md" label="Medium radio" name="sizes" value="md" />
      <Radio size="lg" label="Large radio" name="sizes" value="lg" />
    </div>
  ),
};

export const GroupVertical: Story = {
  render: () => {
    const [value, setValue] = useState("option1");
    return (
      <RadioGroup
        name="vertical"
        label="Select an option"
        value={value}
        onChange={setValue}
        direction="vertical"
      >
        <Radio label="Option 1" value="option1" />
        <Radio label="Option 2" value="option2" />
        <Radio label="Option 3" value="option3" />
      </RadioGroup>
    );
  },
};

export const GroupHorizontal: Story = {
  render: () => {
    const [value, setValue] = useState("md");
    return (
      <RadioGroup
        name="horizontal"
        label="Select size"
        value={value}
        onChange={setValue}
        direction="horizontal"
      >
        <Radio label="S" value="sm" />
        <Radio label="M" value="md" />
        <Radio label="L" value="lg" />
        <Radio label="XL" value="xl" />
      </RadioGroup>
    );
  },
};

export const GroupWithHelper: Story = {
  render: () => {
    const [value, setValue] = useState("");
    return (
      <RadioGroup
        name="helper"
        label="Shipping method"
        helperText="Choose your preferred shipping option"
        value={value}
        onChange={setValue}
        direction="vertical"
      >
        <Radio label="Standard (5-7 days)" value="standard" />
        <Radio label="Express (2-3 days)" value="express" />
        <Radio label="Overnight" value="overnight" />
      </RadioGroup>
    );
  },
};

export const GroupWithError: Story = {
  render: () => (
    <RadioGroup
      name="error"
      label="Payment method"
      error="Please select a payment method"
      direction="vertical"
    >
      <Radio label="Credit Card" value="credit" />
      <Radio label="PayPal" value="paypal" />
      <Radio label="Bank Transfer" value="bank" />
    </RadioGroup>
  ),
};

export const GroupDisabled: Story = {
  render: () => (
    <RadioGroup
      name="disabled-group"
      label="Unavailable options"
      disabled
      defaultValue="option1"
      direction="vertical"
    >
      <Radio label="Option 1" value="option1" />
      <Radio label="Option 2" value="option2" />
      <Radio label="Option 3" value="option3" />
    </RadioGroup>
  ),
};

export const PricingPlans: Story = {
  render: () => {
    const [plan, setPlan] = useState("pro");
    return (
      <RadioGroup
        name="pricing"
        label="Choose your plan"
        value={plan}
        onChange={setPlan}
        direction="vertical"
      >
        <Radio
          label="Free"
          value="free"
          helperText="For individuals getting started"
        />
        <Radio
          label="Pro - $9/month"
          value="pro"
          helperText="For professionals and small teams"
        />
        <Radio
          label="Enterprise - $29/month"
          value="enterprise"
          helperText="For large organizations with advanced needs"
        />
      </RadioGroup>
    );
  },
};

export const SurveyQuestion: Story = {
  render: () => {
    const [rating, setRating] = useState("");
    return (
      <RadioGroup
        name="survey"
        label="How satisfied are you with our service?"
        value={rating}
        onChange={setRating}
        direction="horizontal"
        size="lg"
      >
        <Radio label="Very Unsatisfied" value="1" />
        <Radio label="Unsatisfied" value="2" />
        <Radio label="Neutral" value="3" />
        <Radio label="Satisfied" value="4" />
        <Radio label="Very Satisfied" value="5" />
      </RadioGroup>
    );
  },
};

export const FormExample: Story = {
  render: () => {
    const [gender, setGender] = useState("");
    const [contact, setContact] = useState("email");

    return (
      <div
        style={{
          maxWidth: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <RadioGroup
          name="gender"
          label="Gender"
          value={gender}
          onChange={setGender}
          direction="horizontal"
        >
          <Radio label="Male" value="male" />
          <Radio label="Female" value="female" />
          <Radio label="Other" value="other" />
          <Radio label="Prefer not to say" value="none" />
        </RadioGroup>

        <RadioGroup
          name="contact"
          label="Preferred contact method"
          value={contact}
          onChange={setContact}
          direction="vertical"
        >
          <Radio label="Email" value="email" />
          <Radio label="Phone" value="phone" />
          <Radio label="SMS" value="sms" />
        </RadioGroup>
      </div>
    );
  },
};

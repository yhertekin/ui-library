import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Switch } from "./Switch";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the switch",
    },
    labelPosition: {
      control: "select",
      options: ["left", "right"],
      description: "Position of the label",
    },
    disabled: {
      control: "boolean",
      description: "Disables the switch",
    },
  },
  args: {
    size: "md",
    labelPosition: "right",
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    label: "Enable notifications",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Auto-save",
    helperText: "Automatically save your work every 5 minutes",
  },
};

export const Checked: Story = {
  args: {
    label: "Feature enabled",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled option",
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "Disabled enabled",
    disabled: true,
    defaultChecked: true,
  },
};

export const Small: Story = {
  args: {
    label: "Small switch",
    size: "sm",
  },
};

export const Medium: Story = {
  args: {
    label: "Medium switch",
    size: "md",
  },
};

export const Large: Story = {
  args: {
    label: "Large switch",
    size: "lg",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Switch size="sm" label="Small switch" />
      <Switch size="md" label="Medium switch" />
      <Switch size="lg" label="Large switch" />
    </div>
  ),
};

export const LabelLeft: Story = {
  args: {
    label: "Dark mode",
    labelPosition: "left",
  },
};

export const LabelRight: Story = {
  args: {
    label: "Dark mode",
    labelPosition: "right",
  },
};

export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <div>
        <Switch
          label={`Switch is ${checked ? "ON" : "OFF"}`}
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
      </div>
    );
  },
};

export const SettingsPanel: Story = {
  render: () => {
    const [settings, setSettings] = useState({
      notifications: true,
      darkMode: false,
      autoSave: true,
      analytics: false,
    });

    const handleChange = (key: keyof typeof settings) => {
      setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
      <div style={{ maxWidth: "400px" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: "18px" }}>Settings</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Switch
            label="Push notifications"
            helperText="Receive notifications about updates"
            checked={settings.notifications}
            onChange={() => handleChange("notifications")}
          />
          <Switch
            label="Dark mode"
            helperText="Use dark theme across the app"
            checked={settings.darkMode}
            onChange={() => handleChange("darkMode")}
          />
          <Switch
            label="Auto-save"
            helperText="Automatically save changes"
            checked={settings.autoSave}
            onChange={() => handleChange("autoSave")}
          />
          <Switch
            label="Analytics"
            helperText="Help us improve by sharing usage data"
            checked={settings.analytics}
            onChange={() => handleChange("analytics")}
          />
        </div>
      </div>
    );
  },
};

export const FeatureToggles: Story = {
  render: () => (
    <div style={{ maxWidth: "500px" }}>
      <h3 style={{ margin: "0 0 16px", fontSize: "18px" }}>Feature Flags</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "12px 24px",
          alignItems: "center",
        }}
      >
        <span>New Dashboard</span>
        <Switch defaultChecked />

        <span>Beta Features</span>
        <Switch />

        <span>Experimental UI</span>
        <Switch />

        <span>Developer Mode</span>
        <Switch defaultChecked />
      </div>
    </div>
  ),
};

export const PrivacySettings: Story = {
  render: () => (
    <div style={{ maxWidth: "400px" }}>
      <h3 style={{ margin: "0 0 16px", fontSize: "18px" }}>Privacy</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Switch
          label="Profile visible to everyone"
          labelPosition="left"
          defaultChecked
        />
        <Switch
          label="Show online status"
          labelPosition="left"
          defaultChecked
        />
        <Switch
          label="Allow friend requests"
          labelPosition="left"
          defaultChecked
        />
        <Switch label="Share activity with followers" labelPosition="left" />
      </div>
    </div>
  ),
};

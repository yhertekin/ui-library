import type { Meta, StoryObj } from "@storybook/react";
import { useState, useEffect } from "react";
import { Progress } from "./Progress";
import { Stack } from "../Stack";
import { Button } from "../Button";

const meta: Meta<typeof Progress> = {
  title: "Feedback/Progress",
  component: Progress,
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100 },
      description: "Progress value (0-100)",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size variant",
    },
    variant: {
      control: "select",
      options: ["primary", "success", "warning", "danger", "info"],
      description: "Color variant",
    },
    showLabel: {
      control: "boolean",
      description: "Show percentage label",
    },
    striped: {
      control: "boolean",
      description: "Striped style",
    },
    animated: {
      control: "boolean",
      description: "Animated stripes",
    },
    indeterminate: {
      control: "boolean",
      description: "Indeterminate loading state",
    },
  },
  args: {
    value: 60,
    size: "md",
    variant: "primary",
    showLabel: false,
    striped: false,
    animated: false,
    indeterminate: false,
  },
};

export default meta;
type Story = StoryObj<typeof Progress>;

/** Default progress bar */
export const Default: Story = {};

/** Different values */
export const Values: Story = {
  render: () => (
    <Stack spacing="lg">
      <Progress value={0} showLabel />
      <Progress value={25} showLabel />
      <Progress value={50} showLabel />
      <Progress value={75} showLabel />
      <Progress value={100} showLabel />
    </Stack>
  ),
};

/** Size variants */
export const Sizes: Story = {
  render: () => (
    <Stack spacing="lg">
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Small</p>
        <Progress value={60} size="sm" />
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Medium (default)</p>
        <Progress value={60} size="md" />
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Large</p>
        <Progress value={60} size="lg" />
      </div>
    </Stack>
  ),
};

/** Color variants */
export const ColorVariants: Story = {
  render: () => (
    <Stack spacing="md">
      <Progress value={60} variant="primary" showLabel />
      <Progress value={60} variant="success" showLabel />
      <Progress value={60} variant="warning" showLabel />
      <Progress value={60} variant="danger" showLabel />
      <Progress value={60} variant="info" showLabel />
    </Stack>
  ),
};

/** With percentage labels */
export const WithLabels: Story = {
  render: () => (
    <Stack spacing="md">
      <Progress value={25} showLabel size="sm" />
      <Progress value={50} showLabel size="md" />
      <Progress value={75} showLabel size="lg" />
    </Stack>
  ),
};

/** Custom labels */
export const CustomLabels: Story = {
  render: () => (
    <Stack spacing="md">
      <Progress value={3} max={10} showLabel label="3 of 10" />
      <Progress value={750} max={1000} showLabel label="750 MB / 1 GB" />
      <Progress value={80} showLabel label="Almost there!" />
    </Stack>
  ),
};

/** Striped progress bars */
export const Striped: Story = {
  render: () => (
    <Stack spacing="md">
      <Progress value={40} striped variant="primary" />
      <Progress value={60} striped variant="success" />
      <Progress value={80} striped variant="warning" />
    </Stack>
  ),
};

/** Animated striped progress bars */
export const Animated: Story = {
  render: () => (
    <Stack spacing="md">
      <Progress value={40} striped animated variant="primary" />
      <Progress value={60} striped animated variant="success" />
      <Progress value={80} striped animated variant="info" />
    </Stack>
  ),
};

/** Indeterminate loading state */
export const Indeterminate: Story = {
  render: () => (
    <Stack spacing="md">
      <Progress value={0} indeterminate variant="primary" />
      <Progress value={0} indeterminate variant="success" size="sm" />
      <Progress value={0} indeterminate variant="info" size="lg" />
    </Stack>
  ),
};

/** Animated progress */
export const AnimatedProgress: Story = {
  render: () => {
    const [value, setValue] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setValue((prev) => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }, 50);

      return () => clearInterval(timer);
    }, []);

    return (
      <Stack spacing="md">
        <Progress value={value} showLabel variant="primary" />
        <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
          Auto-incrementing progress bar
        </p>
      </Stack>
    );
  },
};

/** Controlled progress */
export const ControlledProgress: Story = {
  render: () => {
    const [value, setValue] = useState(50);

    return (
      <Stack spacing="lg">
        <Progress value={value} showLabel size="lg" />
        <Stack direction="horizontal" spacing="sm">
          <Button size="sm" onClick={() => setValue(Math.max(0, value - 10))}>
            -10
          </Button>
          <Button size="sm" onClick={() => setValue(Math.min(100, value + 10))}>
            +10
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setValue(0)}>
            Reset
          </Button>
        </Stack>
      </Stack>
    );
  },
};

/** File upload progress */
export const FileUpload: Story = {
  render: () => {
    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(false);

    const startUpload = () => {
      setUploading(true);
      setProgress(0);

      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploading(false);
            return 100;
          }
          return prev + Math.random() * 15;
        });
      }, 200);
    };

    return (
      <div style={{ maxWidth: "400px" }}>
        <Stack spacing="md">
          <div
            style={{
              padding: "24px",
              border: "2px dashed #d1d5db",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            {uploading ? (
              <Stack spacing="sm">
                <p style={{ margin: 0, fontWeight: 500 }}>Uploading...</p>
                <Progress value={progress} showLabel striped animated />
              </Stack>
            ) : progress === 100 ? (
              <Stack spacing="sm">
                <span style={{ fontSize: "32px" }}>✅</span>
                <p style={{ margin: 0, color: "#059669" }}>Upload complete!</p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setProgress(0)}
                >
                  Upload Another
                </Button>
              </Stack>
            ) : (
              <Stack spacing="sm">
                <span style={{ fontSize: "32px" }}>📁</span>
                <p style={{ margin: 0 }}>Drop files here or click to upload</p>
                <Button size="sm" onClick={startUpload}>
                  Select File
                </Button>
              </Stack>
            )}
          </div>
        </Stack>
      </div>
    );
  },
};

/** Storage usage */
export const StorageUsage: Story = {
  render: () => (
    <div style={{ maxWidth: "300px" }}>
      <Stack spacing="lg">
        <div>
          <Stack
            direction="horizontal"
            justify="between"
            style={{ marginBottom: "8px" }}
          >
            <span style={{ fontWeight: 500 }}>Storage</span>
            <span style={{ color: "#6b7280", fontSize: "14px" }}>
              7.5 GB / 10 GB
            </span>
          </Stack>
          <Progress value={75} variant="primary" />
        </div>
        <div>
          <Stack
            direction="horizontal"
            justify="between"
            style={{ marginBottom: "8px" }}
          >
            <span style={{ fontWeight: 500 }}>Bandwidth</span>
            <span style={{ color: "#6b7280", fontSize: "14px" }}>
              45 GB / 100 GB
            </span>
          </Stack>
          <Progress value={45} variant="success" />
        </div>
        <div>
          <Stack
            direction="horizontal"
            justify="between"
            style={{ marginBottom: "8px" }}
          >
            <span style={{ fontWeight: 500 }}>API Calls</span>
            <span style={{ color: "#ef4444", fontSize: "14px" }}>
              9,500 / 10,000
            </span>
          </Stack>
          <Progress value={95} variant="danger" />
        </div>
      </Stack>
    </div>
  ),
};

/** Multi-step form */
export const MultiStepForm: Story = {
  render: () => {
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    return (
      <div style={{ maxWidth: "400px" }}>
        <Stack spacing="lg">
          <div>
            <Stack
              direction="horizontal"
              justify="between"
              style={{ marginBottom: "8px" }}
            >
              <span style={{ fontWeight: 500 }}>
                Step {step} of {totalSteps}
              </span>
              <span style={{ color: "#6b7280", fontSize: "14px" }}>
                {["Account", "Profile", "Preferences", "Complete"][step - 1]}
              </span>
            </Stack>
            <Progress value={(step / totalSteps) * 100} variant="primary" />
          </div>
          <Stack direction="horizontal" spacing="sm" justify="between">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => setStep(Math.min(totalSteps, step + 1))}
              disabled={step === totalSteps}
            >
              {step === totalSteps ? "Complete" : "Next"}
            </Button>
          </Stack>
        </Stack>
      </div>
    );
  },
};

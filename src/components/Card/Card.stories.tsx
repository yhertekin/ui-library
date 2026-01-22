import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "elevated", "outlined"],
      description: "The visual style of the card",
    },
    padding: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
      description: "Padding inside the card",
    },
    clickable: {
      control: "boolean",
      description: "Makes the card clickable with hover effects",
    },
    fullWidth: {
      control: "boolean",
      description: "Makes the card full width",
    },
  },
  args: {
    variant: "default",
    padding: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

/** Default card with body only */
export const Default: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: "400px" }}>
      <Card.Body>
        This is a simple card with just body content. Cards are great for
        grouping related information together.
      </Card.Body>
    </Card>
  ),
};

/** Card with header and body */
export const WithHeader: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: "400px" }}>
      <Card.Header title="Card Title" subtitle="This is a subtitle" />
      <Card.Body>
        Cards can have headers with titles and subtitles to provide context for
        the content below.
      </Card.Body>
    </Card>
  ),
};

/** Card with header, body, and footer */
export const WithFooter: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: "400px" }}>
      <Card.Header title="Confirm Action" />
      <Card.Body>
        Are you sure you want to proceed with this action? This cannot be
        undone.
      </Card.Body>
      <Card.Footer>
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
        <Button variant="primary" size="sm">
          Confirm
        </Button>
      </Card.Footer>
    </Card>
  ),
};

/** Card with header action */
export const WithHeaderAction: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: "400px" }}>
      <Card.Header
        title="Settings"
        subtitle="Manage your preferences"
        action={
          <Button variant="ghost" size="sm">
            Edit
          </Button>
        }
      />
      <Card.Body>
        Configure your account settings and preferences here.
      </Card.Body>
    </Card>
  ),
};

/** Default variant with subtle shadow */
export const VariantDefault: Story = {
  render: () => (
    <Card variant="default" style={{ maxWidth: "300px" }}>
      <Card.Header title="Default Card" />
      <Card.Body>Standard card with subtle shadow and border.</Card.Body>
    </Card>
  ),
};

/** Elevated variant with prominent shadow */
export const VariantElevated: Story = {
  render: () => (
    <Card variant="elevated" style={{ maxWidth: "300px" }}>
      <Card.Header title="Elevated Card" />
      <Card.Body>Card with more prominent shadow for emphasis.</Card.Body>
    </Card>
  ),
};

/** Outlined variant with border only */
export const VariantOutlined: Story = {
  render: () => (
    <Card variant="outlined" style={{ maxWidth: "300px" }}>
      <Card.Header title="Outlined Card" />
      <Card.Body>Card with border only, no shadow.</Card.Body>
    </Card>
  ),
};

/** Clickable card with hover effects */
export const Clickable: Story = {
  render: () => (
    <Card
      clickable
      onClick={() => alert("Card clicked!")}
      style={{ maxWidth: "300px" }}
    >
      <Card.Body>
        <strong>Click me!</strong>
        <p style={{ margin: "8px 0 0" }}>
          This card is clickable and has hover effects.
        </p>
      </Card.Body>
    </Card>
  ),
};

/** All padding variants */
export const PaddingVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
      <Card padding="none" variant="outlined" style={{ width: "150px" }}>
        <Card.Body>No padding</Card.Body>
      </Card>
      <Card padding="sm" variant="outlined" style={{ width: "150px" }}>
        <Card.Body>Small padding</Card.Body>
      </Card>
      <Card padding="md" variant="outlined" style={{ width: "150px" }}>
        <Card.Body>Medium padding</Card.Body>
      </Card>
      <Card padding="lg" variant="outlined" style={{ width: "150px" }}>
        <Card.Body>Large padding</Card.Body>
      </Card>
    </div>
  ),
};

/** Footer alignment options */
export const FooterAlignment: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        maxWidth: "400px",
      }}
    >
      <Card>
        <Card.Body>Footer aligned left</Card.Body>
        <Card.Footer align="left">
          <Button size="sm">Action</Button>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Body>Footer aligned center</Card.Body>
        <Card.Footer align="center">
          <Button size="sm">Action</Button>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Body>Footer aligned right (default)</Card.Body>
        <Card.Footer align="right">
          <Button size="sm">Action</Button>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Body>Footer with space between</Card.Body>
        <Card.Footer align="between">
          <Button variant="ghost" size="sm">
            Cancel
          </Button>
          <Button size="sm">Save</Button>
        </Card.Footer>
      </Card>
    </div>
  ),
};

/** Product card example */
export const ProductCard: Story = {
  render: () => (
    <Card style={{ maxWidth: "300px" }} clickable>
      <div
        style={{
          height: "200px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: "48px",
        }}
      >
        📦
      </div>
      <Card.Body>
        <h3 style={{ margin: "0 0 8px" }}>Product Name</h3>
        <p style={{ margin: "0 0 8px", color: "#6b7280" }}>
          A brief description of this amazing product.
        </p>
        <p style={{ margin: 0, fontWeight: 600, fontSize: "18px" }}>$99.00</p>
      </Card.Body>
      <Card.Footer>
        <Button fullWidth>Add to Cart</Button>
      </Card.Footer>
    </Card>
  ),
};

/** User profile card example */
export const ProfileCard: Story = {
  render: () => (
    <Card variant="elevated" style={{ maxWidth: "350px" }}>
      <Card.Header
        title="John Doe"
        subtitle="Software Engineer"
        action={
          <Button variant="outline" size="sm">
            Follow
          </Button>
        }
      />
      <Card.Body>
        <p style={{ margin: 0 }}>
          Building great user experiences with React and TypeScript. Love open
          source and component libraries.
        </p>
        <div style={{ display: "flex", gap: "24px", marginTop: "16px" }}>
          <div>
            <strong>1.2k</strong>
            <span style={{ color: "#6b7280", marginLeft: "4px" }}>
              followers
            </span>
          </div>
          <div>
            <strong>500</strong>
            <span style={{ color: "#6b7280", marginLeft: "4px" }}>
              following
            </span>
          </div>
        </div>
      </Card.Body>
    </Card>
  ),
};

/** Stats card example */
export const StatsCard: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px" }}>
      <Card style={{ minWidth: "150px" }}>
        <Card.Body>
          <p style={{ margin: "0 0 4px", color: "#6b7280", fontSize: "14px" }}>
            Total Users
          </p>
          <p style={{ margin: 0, fontSize: "28px", fontWeight: 700 }}>12,345</p>
          <p style={{ margin: "8px 0 0", color: "#10b981", fontSize: "14px" }}>
            ↑ 12% from last month
          </p>
        </Card.Body>
      </Card>
      <Card style={{ minWidth: "150px" }}>
        <Card.Body>
          <p style={{ margin: "0 0 4px", color: "#6b7280", fontSize: "14px" }}>
            Revenue
          </p>
          <p style={{ margin: 0, fontSize: "28px", fontWeight: 700 }}>
            $54,321
          </p>
          <p style={{ margin: "8px 0 0", color: "#10b981", fontSize: "14px" }}>
            ↑ 8% from last month
          </p>
        </Card.Body>
      </Card>
      <Card style={{ minWidth: "150px" }}>
        <Card.Body>
          <p style={{ margin: "0 0 4px", color: "#6b7280", fontSize: "14px" }}>
            Active Now
          </p>
          <p style={{ margin: 0, fontSize: "28px", fontWeight: 700 }}>573</p>
          <p style={{ margin: "8px 0 0", color: "#ef4444", fontSize: "14px" }}>
            ↓ 3% from last hour
          </p>
        </Card.Body>
      </Card>
    </div>
  ),
};

/** All variants showcase */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px" }}>
      <Card variant="default" style={{ width: "200px" }}>
        <Card.Header title="Default" />
        <Card.Body>Standard card style</Card.Body>
      </Card>
      <Card variant="elevated" style={{ width: "200px" }}>
        <Card.Header title="Elevated" />
        <Card.Body>Prominent shadow</Card.Body>
      </Card>
      <Card variant="outlined" style={{ width: "200px" }}>
        <Card.Header title="Outlined" />
        <Card.Body>Border only</Card.Body>
      </Card>
    </div>
  ),
};

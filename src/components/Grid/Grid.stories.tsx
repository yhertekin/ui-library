import type { Meta, StoryObj } from "@storybook/react";
import { Grid } from "./Grid";

const meta: Meta<typeof Grid> = {
  title: "Layout/Grid",
  component: Grid,
  tags: ["autodocs"],
  argTypes: {
    columns: {
      control: { type: "range", min: 1, max: 12 },
      description: "Number of columns",
    },
    gap: {
      control: "select",
      options: ["none", "xs", "sm", "md", "lg", "xl", "2xl"],
      description: "Gap between items",
    },
    alignItems: {
      control: "select",
      options: ["start", "center", "end", "stretch"],
      description: "Vertical alignment",
    },
    justifyItems: {
      control: "select",
      options: ["start", "center", "end", "stretch"],
      description: "Horizontal alignment",
    },
  },
  args: {
    columns: 3,
    gap: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Grid>;

// Helper component for visual items
const Box = ({
  children,
  height,
}: {
  children: React.ReactNode;
  height?: string;
}) => (
  <div
    style={{
      background: "#3498db",
      color: "white",
      padding: "16px",
      borderRadius: "8px",
      textAlign: "center",
      fontWeight: 500,
      height: height || "auto",
    }}
  >
    {children}
  </div>
);

/** Basic 3-column grid */
export const Default: Story = {
  render: (args) => (
    <Grid {...args}>
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i}>Item {i + 1}</Box>
      ))}
    </Grid>
  ),
};

/** Different column counts */
export const ColumnCounts: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {[2, 3, 4, 6].map((cols) => (
        <div key={cols}>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>{cols} columns</p>
          <Grid columns={cols as 2 | 3 | 4 | 6} gap="md">
            {Array.from({ length: cols * 2 }, (_, i) => (
              <Box key={i}>{i + 1}</Box>
            ))}
          </Grid>
        </div>
      ))}
    </div>
  ),
};

/** Responsive columns */
export const Responsive: Story = {
  render: () => (
    <div>
      <p style={{ margin: "0 0 16px", color: "#6b7280" }}>
        Resize the window to see columns change: 1 → 2 → 3 → 4
      </p>
      <Grid columns={1} columnsSm={2} columnsMd={3} columnsLg={4} gap="md">
        {Array.from({ length: 8 }, (_, i) => (
          <Box key={i}>Item {i + 1}</Box>
        ))}
      </Grid>
    </div>
  ),
};

/** Gap sizes */
export const GapSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {(["none", "xs", "sm", "md", "lg", "xl"] as const).map((gap) => (
        <div key={gap}>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>gap="{gap}"</p>
          <Grid columns={4} gap={gap}>
            {Array.from({ length: 4 }, (_, i) => (
              <Box key={i}>{i + 1}</Box>
            ))}
          </Grid>
        </div>
      ))}
    </div>
  ),
};

/** Column spanning */
export const ColumnSpanning: Story = {
  render: () => (
    <Grid columns={12} gap="md">
      <Grid.Item colSpan={12}>
        <Box>Full width (12 cols)</Box>
      </Grid.Item>
      <Grid.Item colSpan={6}>
        <Box>Half (6 cols)</Box>
      </Grid.Item>
      <Grid.Item colSpan={6}>
        <Box>Half (6 cols)</Box>
      </Grid.Item>
      <Grid.Item colSpan={4}>
        <Box>Third (4 cols)</Box>
      </Grid.Item>
      <Grid.Item colSpan={4}>
        <Box>Third (4 cols)</Box>
      </Grid.Item>
      <Grid.Item colSpan={4}>
        <Box>Third (4 cols)</Box>
      </Grid.Item>
      <Grid.Item colSpan={8}>
        <Box>8 columns</Box>
      </Grid.Item>
      <Grid.Item colSpan={4}>
        <Box>4 columns</Box>
      </Grid.Item>
    </Grid>
  ),
};

/** Row spanning */
export const RowSpanning: Story = {
  render: () => (
    <Grid columns={4} gap="md">
      <Grid.Item rowSpan={2}>
        <Box height="100%">Spans 2 rows</Box>
      </Grid.Item>
      <Box>1</Box>
      <Box>2</Box>
      <Box>3</Box>
      <Box>4</Box>
      <Box>5</Box>
      <Box>6</Box>
    </Grid>
  ),
};

/** Responsive spanning */
export const ResponsiveSpanning: Story = {
  render: () => (
    <div>
      <p style={{ margin: "0 0 16px", color: "#6b7280" }}>
        Items change span based on screen size
      </p>
      <Grid columns={12} gap="md">
        <Grid.Item colSpan={12} colSpanMd={6} colSpanLg={4}>
          <Box>Responsive item 1</Box>
        </Grid.Item>
        <Grid.Item colSpan={12} colSpanMd={6} colSpanLg={4}>
          <Box>Responsive item 2</Box>
        </Grid.Item>
        <Grid.Item colSpan={12} colSpanMd={12} colSpanLg={4}>
          <Box>Responsive item 3</Box>
        </Grid.Item>
      </Grid>
    </div>
  ),
};

/** Item alignment */
export const Alignment: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
          alignItems="center"
        </p>
        <Grid
          columns={3}
          gap="md"
          alignItems="center"
          style={{
            background: "#f3f4f6",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          <Box height="60px">Short</Box>
          <Box height="100px">Tall</Box>
          <Box height="80px">Medium</Box>
        </Grid>
      </div>
      <div>
        <p style={{ margin: "0 0 8px", fontWeight: 500 }}>alignItems="end"</p>
        <Grid
          columns={3}
          gap="md"
          alignItems="end"
          style={{
            background: "#f3f4f6",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          <Box height="60px">Short</Box>
          <Box height="100px">Tall</Box>
          <Box height="80px">Medium</Box>
        </Grid>
      </div>
    </div>
  ),
};

/** Dashboard layout */
export const DashboardLayout: Story = {
  render: () => (
    <Grid columns={12} gap="lg">
      {/* Stats row */}
      <Grid.Item colSpan={12} colSpanMd={6} colSpanLg={3}>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
            Total Users
          </p>
          <p style={{ margin: "8px 0 0", fontSize: "28px", fontWeight: 700 }}>
            12,345
          </p>
        </div>
      </Grid.Item>
      <Grid.Item colSpan={12} colSpanMd={6} colSpanLg={3}>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
            Revenue
          </p>
          <p style={{ margin: "8px 0 0", fontSize: "28px", fontWeight: 700 }}>
            $54,321
          </p>
        </div>
      </Grid.Item>
      <Grid.Item colSpan={12} colSpanMd={6} colSpanLg={3}>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
            Orders
          </p>
          <p style={{ margin: "8px 0 0", fontSize: "28px", fontWeight: 700 }}>
            1,234
          </p>
        </div>
      </Grid.Item>
      <Grid.Item colSpan={12} colSpanMd={6} colSpanLg={3}>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
            Conversion
          </p>
          <p style={{ margin: "8px 0 0", fontSize: "28px", fontWeight: 700 }}>
            3.2%
          </p>
        </div>
      </Grid.Item>

      {/* Main content and sidebar */}
      <Grid.Item colSpan={12} colSpanLg={8}>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            minHeight: "300px",
          }}
        >
          <h3 style={{ margin: "0 0 16px" }}>Main Chart</h3>
          <div
            style={{
              background: "#f3f4f6",
              height: "200px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6b7280",
            }}
          >
            Chart placeholder
          </div>
        </div>
      </Grid.Item>
      <Grid.Item colSpan={12} colSpanLg={4}>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            minHeight: "300px",
          }}
        >
          <h3 style={{ margin: "0 0 16px" }}>Recent Activity</h3>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{ padding: "12px 0", borderBottom: "1px solid #e5e7eb" }}
            >
              Activity item {i}
            </div>
          ))}
        </div>
      </Grid.Item>
    </Grid>
  ),
};

/** Product grid */
export const ProductGrid: Story = {
  render: () => (
    <Grid columns={1} columnsSm={2} columnsLg={3} columnsXl={4} gap="lg">
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          style={{
            background: "white",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{ height: "150px", background: `hsl(${i * 45}, 70%, 60%)` }}
          />
          <div style={{ padding: "16px" }}>
            <h4 style={{ margin: "0 0 8px" }}>Product {i + 1}</h4>
            <p
              style={{ margin: "0 0 12px", color: "#6b7280", fontSize: "14px" }}
            >
              Product description goes here
            </p>
            <p style={{ margin: 0, fontWeight: 600 }}>
              ${(19.99 + i * 10).toFixed(2)}
            </p>
          </div>
        </div>
      ))}
    </Grid>
  ),
};

/** Holy grail layout */
export const HolyGrailLayout: Story = {
  render: () => (
    <Grid columns={12} gap="md">
      {/* Header */}
      <Grid.Item colSpan={12}>
        <div
          style={{
            background: "#1f2937",
            color: "white",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          Header
        </div>
      </Grid.Item>

      {/* Left sidebar */}
      <Grid.Item
        colSpan={12}
        colSpanMd={3}
        colSpanLg={2}
        style={{ height: "100%" }}
      >
        <div
          style={{
            background: "#f3f4f6",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          Sidebar
        </div>
      </Grid.Item>

      {/* Main content */}
      <Grid.Item colSpan={12} colSpanMd={9} colSpanLg={8}>
        <div
          style={{
            background: "white",
            padding: "16px",
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            // height: "100%",
          }}
        >
          Main Content
        </div>
      </Grid.Item>

      {/* Right sidebar (only on large screens) */}
      <Grid.Item colSpan={12} colSpanLg={2}>
        <div
          style={{
            background: "#f3f4f6",
            padding: "16px",
            borderRadius: "8px",
            // height: "100%",
          }}
        >
          Right Sidebar
        </div>
      </Grid.Item>

      {/* Footer */}
      <Grid.Item colSpan={12}>
        <div
          style={{
            background: "#374151",
            color: "white",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          Footer
        </div>
      </Grid.Item>
    </Grid>
  ),
};

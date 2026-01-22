import type { Meta, StoryObj } from "@storybook/react";
import { Container } from "./Container";

const meta: Meta<typeof Container> = {
  title: "Layout/Container",
  component: Container,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl", "full"],
      description: "Maximum width of the container",
    },
    centered: {
      control: "boolean",
      description: "Center the container horizontally",
    },
    padding: {
      control: "boolean",
      description: "Add horizontal padding",
    },
    as: {
      control: "select",
      options: ["div", "section", "article", "main", "header", "footer"],
      description: "HTML element to render as",
    },
  },
  args: {
    size: "lg",
    centered: true,
    padding: true,
  },
  decorators: [
    (Story) => (
      <div
        style={{ background: "#f3f4f6", minHeight: "200px", padding: "20px 0" }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Container>;

// Helper component to show container bounds
const ContentBox = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      background: "white",
      padding: "24px",
      borderRadius: "8px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    }}
  >
    {children}
  </div>
);

/** Default container (lg size) */
export const Default: Story = {
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>Default Container</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          This container has a max-width of 1024px and is centered with padding.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** Small container (640px) */
export const Small: Story = {
  args: { size: "sm" },
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>Small Container</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          Max-width: 640px. Great for articles and narrow content.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** Medium container (768px) */
export const Medium: Story = {
  args: { size: "md" },
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>Medium Container</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          Max-width: 768px. Good for forms and medium-width content.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** Large container (1024px) */
export const Large: Story = {
  args: { size: "lg" },
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>Large Container</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          Max-width: 1024px. Standard page width for most content.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** Extra large container (1280px) */
export const ExtraLarge: Story = {
  args: { size: "xl" },
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>Extra Large Container</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          Max-width: 1280px. For wide layouts and dashboards.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** Full width container */
export const FullWidth: Story = {
  args: { size: "full" },
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>Full Width Container</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          No max-width constraint. Takes full available width.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** All sizes comparison */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {(["sm", "md", "lg", "xl", "full"] as const).map((size) => (
        <Container key={size} size={size}>
          <div
            style={{
              background: "white",
              padding: "16px",
              borderRadius: "8px",
              border: "2px dashed #d1d5db",
            }}
          >
            <strong>{size}</strong> -{" "}
            {size === "sm"
              ? "640px"
              : size === "md"
                ? "768px"
                : size === "lg"
                  ? "1024px"
                  : size === "xl"
                    ? "1280px"
                    : "100%"}
          </div>
        </Container>
      ))}
    </div>
  ),
};

/** Without centering */
export const NotCentered: Story = {
  args: { centered: false, size: "md" },
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>Not Centered</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          This container is aligned to the left instead of centered.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** Without padding */
export const NoPadding: Story = {
  args: { padding: false },
  render: (args) => (
    <Container {...args}>
      <ContentBox>
        <h2 style={{ margin: "0 0 8px" }}>No Padding</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          This container has no horizontal padding.
        </p>
      </ContentBox>
    </Container>
  ),
};

/** As different HTML elements */
export const SemanticElements: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Container as="header" size="full">
        <div
          style={{
            background: "#1f2937",
            color: "white",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          Header Element
        </div>
      </Container>

      <Container as="main">
        <ContentBox>
          <h2 style={{ margin: "0 0 8px" }}>Main Element</h2>
          <p style={{ margin: 0, color: "#6b7280" }}>Primary content area</p>
        </ContentBox>
      </Container>

      <Container as="footer" size="full">
        <div
          style={{
            background: "#374151",
            color: "white",
            padding: "16px",
            borderRadius: "8px",
          }}
        >
          Footer Element
        </div>
      </Container>
    </div>
  ),
};

/** Page layout example */
export const PageLayout: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
      {/* Header - full width */}
      <div style={{ background: "#1f2937" }}>
        <Container size="xl" as="header">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 0",
              color: "white",
            }}
          >
            <span style={{ fontWeight: "bold", fontSize: "20px" }}>Logo</span>
            <nav style={{ display: "flex", gap: "24px" }}>
              <a href="#" style={{ color: "white" }}>
                Home
              </a>
              <a href="#" style={{ color: "white" }}>
                About
              </a>
              <a href="#" style={{ color: "white" }}>
                Contact
              </a>
            </nav>
          </div>
        </Container>
      </div>

      {/* Main content */}
      <Container as="main" style={{ padding: "48px 0" }}>
        <h1 style={{ margin: "0 0 16px" }}>Welcome to Our Site</h1>
        <p style={{ margin: "0 0 24px", color: "#6b7280", fontSize: "18px" }}>
          This is an example of a typical page layout using the Container
          component.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
          }}
        >
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                background: "white",
                padding: "24px",
                borderRadius: "8px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              }}
            >
              <h3 style={{ margin: "0 0 8px" }}>Card {i}</h3>
              <p style={{ margin: 0, color: "#6b7280" }}>
                Some content for this card.
              </p>
            </div>
          ))}
        </div>
      </Container>

      {/* Footer - full width */}
      <div style={{ background: "#111827" }}>
        <Container size="xl" as="footer">
          <div
            style={{ padding: "24px 0", color: "#9ca3af", textAlign: "center" }}
          >
            © 2024 Company Name. All rights reserved.
          </div>
        </Container>
      </div>
    </div>
  ),
};

/** Article layout */
export const ArticleLayout: Story = {
  render: () => (
    <Container size="sm" as="article">
      <ContentBox>
        <h1 style={{ margin: "0 0 8px", fontSize: "32px" }}>Article Title</h1>
        <p style={{ margin: "0 0 24px", color: "#6b7280" }}>
          Published on January 15, 2024 • 5 min read
        </p>
        <p style={{ margin: "0 0 16px", lineHeight: 1.7 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
        <p style={{ margin: "0 0 16px", lineHeight: 1.7 }}>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident, sunt in culpa qui officia deserunt mollit anim id est
          laborum.
        </p>
        <p style={{ margin: 0, lineHeight: 1.7 }}>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo.
        </p>
      </ContentBox>
    </Container>
  ),
};

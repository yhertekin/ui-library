import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Pagination } from "./Pagination";
import { Stack } from "../Stack";

const meta: Meta<typeof Pagination> = {
  title: "Data Display/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size variant",
    },
    variant: {
      control: "select",
      options: ["default", "outlined", "simple"],
      description: "Visual variant",
    },
    siblings: {
      control: { type: "range", min: 0, max: 3 },
      description: "Number of sibling pages to show",
    },
    boundaries: {
      control: { type: "range", min: 0, max: 2 },
      description: "Number of boundary pages to show",
    },
    showFirstLast: {
      control: "boolean",
      description: "Show first/last buttons",
    },
    showPrevNext: {
      control: "boolean",
      description: "Show previous/next buttons",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
    },
  },
  args: {
    size: "md",
    variant: "default",
    siblings: 1,
    boundaries: 1,
    showPrevNext: true,
    showFirstLast: false,
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

/** Interactive pagination */
export const Default: Story = {
  render: (args) => {
    const [page, setPage] = useState(1);
    return (
      <div>
        <p style={{ margin: "0 0 16px", color: "#6b7280" }}>
          Current page: {page}
        </p>
        <Pagination {...args} page={page} totalPages={10} onChange={setPage} />
      </div>
    );
  },
};

/** Few pages */
export const FewPages: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    return <Pagination page={page} totalPages={5} onChange={setPage} />;
  },
};

/** Many pages */
export const ManyPages: Story = {
  render: () => {
    const [page, setPage] = useState(50);
    return <Pagination page={page} totalPages={100} onChange={setPage} />;
  },
};

/** Size variants */
export const Sizes: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <Stack spacing="lg">
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Small</p>
          <Pagination
            page={page}
            totalPages={10}
            onChange={setPage}
            size="sm"
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Medium (default)</p>
          <Pagination
            page={page}
            totalPages={10}
            onChange={setPage}
            size="md"
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Large</p>
          <Pagination
            page={page}
            totalPages={10}
            onChange={setPage}
            size="lg"
          />
        </div>
      </Stack>
    );
  },
};

/** Default variant */
export const DefaultVariant: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <Pagination
        page={page}
        totalPages={10}
        onChange={setPage}
        variant="default"
      />
    );
  },
};

/** Outlined variant */
export const OutlinedVariant: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <Pagination
        page={page}
        totalPages={10}
        onChange={setPage}
        variant="outlined"
      />
    );
  },
};

/** Simple variant */
export const SimpleVariant: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <Pagination
        page={page}
        totalPages={10}
        onChange={setPage}
        variant="simple"
      />
    );
  },
};

/** All variants comparison */
export const AllVariants: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <Stack spacing="lg">
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Default</p>
          <Pagination
            page={page}
            totalPages={10}
            onChange={setPage}
            variant="default"
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Outlined</p>
          <Pagination
            page={page}
            totalPages={10}
            onChange={setPage}
            variant="outlined"
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>Simple</p>
          <Pagination
            page={page}
            totalPages={10}
            onChange={setPage}
            variant="simple"
          />
        </div>
      </Stack>
    );
  },
};

/** With first/last buttons */
export const WithFirstLast: Story = {
  render: () => {
    const [page, setPage] = useState(50);
    return (
      <Pagination
        page={page}
        totalPages={100}
        onChange={setPage}
        showFirstLast
      />
    );
  },
};

/** Without prev/next buttons */
export const WithoutPrevNext: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <Pagination
        page={page}
        totalPages={10}
        onChange={setPage}
        showPrevNext={false}
      />
    );
  },
};

/** All navigation buttons */
export const AllNavigation: Story = {
  render: () => {
    const [page, setPage] = useState(50);
    return (
      <Pagination
        page={page}
        totalPages={100}
        onChange={setPage}
        showFirstLast
        showPrevNext
      />
    );
  },
};

/** Custom siblings */
export const CustomSiblings: Story = {
  render: () => {
    const [page, setPage] = useState(50);
    return (
      <Stack spacing="lg">
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>siblings={0}</p>
          <Pagination
            page={page}
            totalPages={100}
            onChange={setPage}
            siblings={0}
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
            siblings={1} (default)
          </p>
          <Pagination
            page={page}
            totalPages={100}
            onChange={setPage}
            siblings={1}
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>siblings={2}</p>
          <Pagination
            page={page}
            totalPages={100}
            onChange={setPage}
            siblings={2}
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>siblings={3}</p>
          <Pagination
            page={page}
            totalPages={100}
            onChange={setPage}
            siblings={3}
          />
        </div>
      </Stack>
    );
  },
};

/** Custom boundaries */
export const CustomBoundaries: Story = {
  render: () => {
    const [page, setPage] = useState(50);
    return (
      <Stack spacing="lg">
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>boundaries={0}</p>
          <Pagination
            page={page}
            totalPages={100}
            onChange={setPage}
            boundaries={0}
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>
            boundaries={1} (default)
          </p>
          <Pagination
            page={page}
            totalPages={100}
            onChange={setPage}
            boundaries={1}
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontWeight: 500 }}>boundaries={2}</p>
          <Pagination
            page={page}
            totalPages={100}
            onChange={setPage}
            boundaries={2}
          />
        </div>
      </Stack>
    );
  },
};

/** Disabled state */
export const Disabled: Story = {
  render: () => (
    <Pagination page={5} totalPages={10} onChange={() => {}} disabled />
  ),
};

/** Table pagination */
export const TablePagination: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    const itemsPerPage = 10;
    const totalItems = 247;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const startItem = (page - 1) * itemsPerPage + 1;
    const endItem = Math.min(page * itemsPerPage, totalItems);

    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px",
          background: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <span style={{ color: "#6b7280", fontSize: "14px" }}>
          Showing {startItem} to {endItem} of {totalItems} results
        </span>
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={setPage}
          size="sm"
        />
      </div>
    );
  },
};

/** Card grid pagination */
export const CardGridPagination: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    const totalPages = 12;

    return (
      <Stack spacing="lg" align="center">
        {/* Simulated card grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            width: "100%",
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              style={{
                background: "white",
                padding: "24px",
                borderRadius: "8px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              Item {(page - 1) * 6 + i + 1}
            </div>
          ))}
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={setPage}
          showFirstLast
        />
      </Stack>
    );
  },
};

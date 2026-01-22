import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Grid } from "./Grid";
import { hasModuleClass } from "../../test/utils";

describe("Grid", () => {
  it("renders children correctly", () => {
    render(
      <Grid>
        <div>Item 1</div>
        <div>Item 2</div>
      </Grid>,
    );
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("renders as div by default", () => {
    render(<Grid data-testid="grid">Content</Grid>);
    expect(screen.getByTestId("grid").tagName).toBe("DIV");
  });

  it("renders as different elements", () => {
    const { rerender } = render(
      <Grid as="section" data-testid="grid">
        Content
      </Grid>,
    );
    expect(screen.getByTestId("grid").tagName).toBe("SECTION");

    rerender(
      <Grid as="ul" data-testid="grid">
        Content
      </Grid>,
    );
    expect(screen.getByTestId("grid").tagName).toBe("UL");
  });

  it("applies column classes correctly", () => {
    const { rerender } = render(
      <Grid columns={3} data-testid="grid">
        Content
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("grid"), "cols-3")).toBe(true);

    rerender(
      <Grid columns={6} data-testid="grid">
        Content
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("grid"), "cols-6")).toBe(true);

    rerender(
      <Grid columns={12} data-testid="grid">
        Content
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("grid"), "cols-12")).toBe(true);
  });

  it("applies responsive column classes", () => {
    render(
      <Grid columns={1} columnsMd={2} columnsLg={4} data-testid="grid">
        Content
      </Grid>,
    );
    const grid = screen.getByTestId("grid");
    expect(hasModuleClass(grid, "cols-1")).toBe(true);
    expect(hasModuleClass(grid, "cols-md-2")).toBe(true);
    expect(hasModuleClass(grid, "cols-lg-4")).toBe(true);
  });

  it("applies gap classes correctly", () => {
    const { rerender } = render(
      <Grid gap="none" data-testid="grid">
        Content
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("grid"), "gap-none")).toBe(true);

    rerender(
      <Grid gap="md" data-testid="grid">
        Content
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("grid"), "gap-md")).toBe(true);

    rerender(
      <Grid gap="xl" data-testid="grid">
        Content
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("grid"), "gap-xl")).toBe(true);
  });

  it("applies row and column gap separately", () => {
    render(
      <Grid gap="md" rowGap="lg" columnGap="sm" data-testid="grid">
        Content
      </Grid>,
    );
    const grid = screen.getByTestId("grid");
    expect(hasModuleClass(grid, "gap-md")).toBe(true);
    expect(hasModuleClass(grid, "row-gap-lg")).toBe(true);
    expect(hasModuleClass(grid, "col-gap-sm")).toBe(true);
  });

  it("applies alignment classes", () => {
    render(
      <Grid alignItems="center" justifyItems="end" data-testid="grid">
        Content
      </Grid>,
    );
    const grid = screen.getByTestId("grid");
    expect(hasModuleClass(grid, "align-center")).toBe(true);
    expect(hasModuleClass(grid, "justify-end")).toBe(true);
  });

  it("accepts custom className", () => {
    render(
      <Grid className="custom-class" data-testid="grid">
        Content
      </Grid>,
    );
    expect(screen.getByTestId("grid")).toHaveClass("custom-class");
  });
});

describe("Grid.Item", () => {
  it("renders children correctly", () => {
    render(
      <Grid>
        <Grid.Item>Item Content</Grid.Item>
      </Grid>,
    );
    expect(screen.getByText("Item Content")).toBeInTheDocument();
  });

  it("applies colSpan classes", () => {
    render(
      <Grid>
        <Grid.Item colSpan={6} data-testid="item">
          Content
        </Grid.Item>
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("item"), "span-6")).toBe(true);
  });

  it("applies full span class", () => {
    render(
      <Grid>
        <Grid.Item colSpan="full" data-testid="item">
          Content
        </Grid.Item>
      </Grid>,
    );
    expect(hasModuleClass(screen.getByTestId("item"), "span-full")).toBe(true);
  });

  it("applies responsive span classes", () => {
    render(
      <Grid>
        <Grid.Item colSpan={12} colSpanMd={6} colSpanLg={4} data-testid="item">
          Content
        </Grid.Item>
      </Grid>,
    );
    const item = screen.getByTestId("item");
    expect(hasModuleClass(item, "span-12")).toBe(true);
    expect(hasModuleClass(item, "span-md-6")).toBe(true);
    expect(hasModuleClass(item, "span-lg-4")).toBe(true);
  });

  it("applies rowSpan via style", () => {
    render(
      <Grid>
        <Grid.Item rowSpan={2} data-testid="item">
          Content
        </Grid.Item>
      </Grid>,
    );
    expect(screen.getByTestId("item")).toHaveStyle({ gridRow: "span 2" });
  });

  it("renders as different elements", () => {
    render(
      <Grid as="ul">
        <Grid.Item as="li" data-testid="item">
          Content
        </Grid.Item>
      </Grid>,
    );
    expect(screen.getByTestId("item").tagName).toBe("LI");
  });
});

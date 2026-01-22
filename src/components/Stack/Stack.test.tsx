import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Stack } from "./Stack";
import { hasModuleClass } from "../../test/utils";

describe("Stack", () => {
  it("renders children correctly", () => {
    render(
      <Stack>
        <div>item 1</div>
        <div>item 2</div>
      </Stack>,
    );
    expect(screen.getByText("item 1")).toBeInTheDocument();
    expect(screen.getByText("item 2")).toBeInTheDocument();
  });

  it("renders as div by default", () => {
    render(<Stack data-testid="stack">content</Stack>);
    expect(screen.getByTestId("stack").tagName).toBe("DIV");
  });

  it("renders as different elements", () => {
    const { rerender } = render(
      <Stack as="section" data-testid="stack">
        Content
      </Stack>,
    );
    expect(screen.getByTestId("stack").tagName).toBe("SECTION");

    rerender(
      <Stack as="nav" data-testid="stack">
        Content
      </Stack>,
    );
    expect(screen.getByTestId("stack").tagName).toBe("NAV");

    rerender(
      <Stack as="ul" data-testid="stack">
        Content
      </Stack>,
    );
    expect(screen.getByTestId("stack").tagName).toBe("UL");
  });

  it("applies direction classes correctly", () => {
    const { rerender } = render(
      <Stack direction="vertical" data-testid="stack">
        content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "vertical")).toBe(true);
    rerender(
      <Stack direction="horizontal" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "horizontal")).toBe(
      true,
    );
  });

  it("defaults to vertical direction", () => {
    render(<Stack data-testid="stack">Content</Stack>);
    expect(hasModuleClass(screen.getByTestId("stack"), "vertical")).toBe(true);
  });

  it("applies spacing classes correctly", () => {
    const { rerender } = render(
      <Stack spacing="none" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "spacing-none")).toBe(
      true,
    );

    rerender(
      <Stack spacing="xs" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "spacing-xs")).toBe(
      true,
    );

    rerender(
      <Stack spacing="md" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "spacing-md")).toBe(
      true,
    );

    rerender(
      <Stack spacing="xl" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "spacing-xl")).toBe(
      true,
    );
  });

  it("applies align classes correctly", () => {
    const { rerender } = render(
      <Stack align="start" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "align-start")).toBe(
      true,
    );

    rerender(
      <Stack align="center" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "align-center")).toBe(
      true,
    );

    rerender(
      <Stack align="end" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "align-end")).toBe(true);
  });

  it("applies justify classes correctly", () => {
    const { rerender } = render(
      <Stack justify="start" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "justify-start")).toBe(
      true,
    );

    rerender(
      <Stack justify="center" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "justify-center")).toBe(
      true,
    );

    rerender(
      <Stack justify="between" data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "justify-between")).toBe(
      true,
    );
  });
  it("applies wrap class", () => {
    render(
      <Stack wrap data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "wrap")).toBe(true);
  });

  it("applies reverse class", () => {
    render(
      <Stack reverse data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "reverse")).toBe(true);
  });

  it("applies fullWidth class", () => {
    render(
      <Stack fullWidth data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "fullWidth")).toBe(true);
  });

  it("applies fullHeight class", () => {
    render(
      <Stack fullHeight data-testid="stack">
        Content
      </Stack>,
    );
    expect(hasModuleClass(screen.getByTestId("stack"), "fullHeight")).toBe(
      true,
    );
  });
  it("accepts custom className", () => {
    render(
      <Stack className="custom-class" data-testid="stack">
        Content
      </Stack>,
    );
    expect(screen.getByTestId("stack")).toHaveClass("custom-class");
  });
});

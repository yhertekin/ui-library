import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Flex } from "./Flex";
import { hasModuleClass } from "../../test/utils";

describe("Flex", () => {
  it("renders children correctly", () => {
    render(
      <Flex>
        <div>Item 1</div>
        <div>Item 2</div>
      </Flex>,
    );
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("renders as div by default", () => {
    render(<Flex data-testid="flex">Content</Flex>);
    expect(screen.getByTestId("flex").tagName).toBe("DIV");
  });

  it("renders as different elements", () => {
    const { rerender } = render(
      <Flex as="section" data-testid="flex">
        Content
      </Flex>,
    );
    expect(screen.getByTestId("flex").tagName).toBe("SECTION");

    rerender(
      <Flex as="nav" data-testid="flex">
        Content
      </Flex>,
    );
    expect(screen.getByTestId("flex").tagName).toBe("NAV");

    rerender(
      <Flex as="span" data-testid="flex">
        Content
      </Flex>,
    );
    expect(screen.getByTestId("flex").tagName).toBe("SPAN");
  });

  it("applies direction classes correctly", () => {
    const { rerender } = render(
      <Flex direction="row" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "direction-row")).toBe(
      true,
    );

    rerender(
      <Flex direction="column" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "direction-column")).toBe(
      true,
    );

    rerender(
      <Flex direction="row-reverse" data-testid="flex">
        Content
      </Flex>,
    );
    expect(
      hasModuleClass(screen.getByTestId("flex"), "direction-row-reverse"),
    ).toBe(true);

    rerender(
      <Flex direction="column-reverse" data-testid="flex">
        Content
      </Flex>,
    );
    expect(
      hasModuleClass(screen.getByTestId("flex"), "direction-column-reverse"),
    ).toBe(true);
  });

  it("applies wrap classes correctly", () => {
    const { rerender } = render(
      <Flex wrap="nowrap" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "wrap-nowrap")).toBe(
      true,
    );

    rerender(
      <Flex wrap="wrap" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "wrap-wrap")).toBe(true);

    rerender(
      <Flex wrap="wrap-reverse" data-testid="flex">
        Content
      </Flex>,
    );
    expect(
      hasModuleClass(screen.getByTestId("flex"), "wrap-wrap-reverse"),
    ).toBe(true);
  });

  it("applies align classes correctly", () => {
    const { rerender } = render(
      <Flex align="start" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "align-start")).toBe(
      true,
    );

    rerender(
      <Flex align="center" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "align-center")).toBe(
      true,
    );

    rerender(
      <Flex align="end" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "align-end")).toBe(true);

    rerender(
      <Flex align="stretch" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "align-stretch")).toBe(
      true,
    );

    rerender(
      <Flex align="baseline" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "align-baseline")).toBe(
      true,
    );
  });

  it("applies justify classes correctly", () => {
    const { rerender } = render(
      <Flex justify="start" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "justify-start")).toBe(
      true,
    );

    rerender(
      <Flex justify="center" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "justify-center")).toBe(
      true,
    );

    rerender(
      <Flex justify="between" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "justify-between")).toBe(
      true,
    );

    rerender(
      <Flex justify="around" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "justify-around")).toBe(
      true,
    );

    rerender(
      <Flex justify="evenly" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "justify-evenly")).toBe(
      true,
    );
  });

  it("applies gap classes correctly", () => {
    const { rerender } = render(
      <Flex gap="none" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "gap-none")).toBe(true);

    rerender(
      <Flex gap="md" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "gap-md")).toBe(true);

    rerender(
      <Flex gap="xl" data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "gap-xl")).toBe(true);
  });

  it("applies row and column gap separately", () => {
    render(
      <Flex gap="md" rowGap="lg" columnGap="sm" data-testid="flex">
        Content
      </Flex>,
    );
    const flex = screen.getByTestId("flex");
    expect(hasModuleClass(flex, "gap-md")).toBe(true);
    expect(hasModuleClass(flex, "row-gap-lg")).toBe(true);
    expect(hasModuleClass(flex, "col-gap-sm")).toBe(true);
  });

  it("applies inline class", () => {
    render(
      <Flex inline data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "inline")).toBe(true);
  });

  it("applies fullWidth class", () => {
    render(
      <Flex fullWidth data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "fullWidth")).toBe(true);
  });

  it("applies fullHeight class", () => {
    render(
      <Flex fullHeight data-testid="flex">
        Content
      </Flex>,
    );
    expect(hasModuleClass(screen.getByTestId("flex"), "fullHeight")).toBe(true);
  });

  it("accepts custom className", () => {
    render(
      <Flex className="custom-class" data-testid="flex">
        Content
      </Flex>,
    );
    expect(screen.getByTestId("flex")).toHaveClass("custom-class");
  });
});

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "./Button";
import { hasModuleClass } from "../../test/utils";

describe("Button", () => {
  it("renders with children text", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: /click me/i }),
    ).toBeInTheDocument();
  });

  it("renders with default type='button'", () => {
    render(<Button>click me</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("renders with custom type", () => {
    render(<Button type="submit">click me</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("applies variant clasess correctly", () => {
    const { rerender } = render(<Button variant="primary">Button</Button>);
    expect(hasModuleClass(screen.getByRole("button"), "primary")).toBe(true);

    rerender(<Button variant="secondary">Button</Button>);
    expect(hasModuleClass(screen.getByRole("button"), "secondary")).toBe(true);

    rerender(<Button variant="outline">Button</Button>);
    expect(hasModuleClass(screen.getByRole("button"), "outline")).toBe(true);

    rerender(<Button variant="ghost">Button</Button>);
    expect(hasModuleClass(screen.getByRole("button"), "ghost")).toBe(true);

    rerender(<Button variant="danger">Button</Button>);
    expect(hasModuleClass(screen.getByRole("button"), "danger")).toBe(true);
  });
});

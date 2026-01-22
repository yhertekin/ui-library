import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Spinner } from "./Spinner";
import { hasModuleClass } from "../../test/utils";

describe("Spinner", () => {
  it("renders with status role", () => {
    render(<Spinner />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("has default aria-label", () => {
    render(<Spinner />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Loading");
  });

  it("accepts custom label", () => {
    render(<Spinner label="Please wait" />);
    expect(screen.getByRole("status")).toHaveAttribute(
      "aria-label",
      "Please wait",
    );
  });

  it("renders screen reader text", () => {
    render(<Spinner label="Loading data" />);
    expect(screen.getByText("Loading data")).toBeInTheDocument();
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Spinner size="xs" />);
    expect(hasModuleClass(screen.getByRole("status"), "xs")).toBe(true);

    rerender(<Spinner size="sm" />);
    expect(hasModuleClass(screen.getByRole("status"), "sm")).toBe(true);

    rerender(<Spinner size="md" />);
    expect(hasModuleClass(screen.getByRole("status"), "md")).toBe(true);

    rerender(<Spinner size="lg" />);
    expect(hasModuleClass(screen.getByRole("status"), "lg")).toBe(true);

    rerender(<Spinner size="xl" />);
    expect(hasModuleClass(screen.getByRole("status"), "xl")).toBe(true);
  });

  it("applies variant classes correctly", () => {
    const { rerender } = render(<Spinner variant="primary" />);
    expect(hasModuleClass(screen.getByRole("status"), "primary")).toBe(true);

    rerender(<Spinner variant="secondary" />);
    expect(hasModuleClass(screen.getByRole("status"), "secondary")).toBe(true);

    rerender(<Spinner variant="white" />);
    expect(hasModuleClass(screen.getByRole("status"), "white")).toBe(true);

    rerender(<Spinner variant="current" />);
    expect(hasModuleClass(screen.getByRole("status"), "current")).toBe(true);
  });

  it("accepts custom className", () => {
    render(<Spinner className="custom-class" />);
    expect(screen.getByRole("status")).toHaveClass("custom-class");
  });

  it("renders SVG element", () => {
    const { container } = render(<Spinner />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});

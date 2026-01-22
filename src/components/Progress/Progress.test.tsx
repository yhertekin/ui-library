import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Progress } from "./Progress";
import { hasModuleClass } from "../../test/utils";

describe("Progress", () => {
  it("renders with progressbar role", () => {
    render(<Progress value={50} />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("sets aria-valuenow correctly", () => {
    render(<Progress value={75} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "75",
    );
  });

  it("sets aria-valuemin and aria-valuemax", () => {
    render(<Progress value={50} />);
    const progressbar = screen.getByRole("progressbar");
    expect(progressbar).toHaveAttribute("aria-valuemin", "0");
    expect(progressbar).toHaveAttribute("aria-valuemax", "100");
  });

  it("respects custom max value", () => {
    render(<Progress value={50} max={200} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuemax",
      "200",
    );
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Progress value={50} size="sm" />);
    expect(hasModuleClass(screen.getByRole("progressbar"), "sm")).toBe(true);

    rerender(<Progress value={50} size="md" />);
    expect(hasModuleClass(screen.getByRole("progressbar"), "md")).toBe(true);

    rerender(<Progress value={50} size="lg" />);
    expect(hasModuleClass(screen.getByRole("progressbar"), "lg")).toBe(true);
  });

  it("applies variant classes to bar", () => {
    const { container, rerender } = render(
      <Progress value={50} variant="primary" />,
    );
    let bar = container.querySelector('[class*="bar"]');
    expect(bar && hasModuleClass(bar as HTMLElement, "primary")).toBe(true);

    rerender(<Progress value={50} variant="success" />);
    bar = container.querySelector('[class*="bar"]');
    expect(bar && hasModuleClass(bar as HTMLElement, "success")).toBe(true);

    rerender(<Progress value={50} variant="danger" />);
    bar = container.querySelector('[class*="bar"]');
    expect(bar && hasModuleClass(bar as HTMLElement, "danger")).toBe(true);
  });

  it("does not show label by default", () => {
    render(<Progress value={50} />);
    expect(screen.queryByText("50%")).not.toBeInTheDocument();
  });

  it("shows percentage label when showLabel is true", () => {
    render(<Progress value={50} showLabel />);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("shows custom label", () => {
    render(<Progress value={50} showLabel label="Half done" />);
    expect(screen.getByText("Half done")).toBeInTheDocument();
  });

  it("rounds percentage in label", () => {
    render(<Progress value={33.33} showLabel />);
    expect(screen.getByText("33%")).toBeInTheDocument();
  });

  it("applies striped class", () => {
    const { container } = render(<Progress value={50} striped />);
    const bar = container.querySelector('[class*="bar"]');
    expect(bar && hasModuleClass(bar as HTMLElement, "striped")).toBe(true);
  });

  it("applies animated class", () => {
    const { container } = render(<Progress value={50} animated />);
    const bar = container.querySelector('[class*="bar"]');
    expect(bar && hasModuleClass(bar as HTMLElement, "animated")).toBe(true);
  });

  it("applies indeterminate class", () => {
    const { container } = render(<Progress value={0} indeterminate />);
    const bar = container.querySelector('[class*="bar"]');
    expect(bar && hasModuleClass(bar as HTMLElement, "indeterminate")).toBe(
      true,
    );
  });

  it("does not set aria-valuenow when indeterminate", () => {
    render(<Progress value={50} indeterminate />);
    expect(screen.getByRole("progressbar")).not.toHaveAttribute(
      "aria-valuenow",
    );
  });

  it("does not show label when indeterminate", () => {
    render(<Progress value={50} indeterminate showLabel />);
    expect(screen.queryByText("50%")).not.toBeInTheDocument();
  });

  it("clamps value to 0-100 range", () => {
    const { container, rerender } = render(<Progress value={150} />);
    let bar = container.querySelector('[class*="bar"]') as HTMLElement;
    expect(bar.style.width).toBe("100%");

    rerender(<Progress value={-50} />);
    bar = container.querySelector('[class*="bar"]') as HTMLElement;
    expect(bar.style.width).toBe("0%");
  });
});

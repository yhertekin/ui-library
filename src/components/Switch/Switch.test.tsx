import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Switch } from "./Switch";
import { hasModuleClass } from "../../test/utils";

describe("Switch", () => {
  it("renders a switch input", () => {
    render(<Switch />);
    expect(screen.getByRole("switch")).toBeInTheDocument();
  });

  it("renders with label", () => {
    render(<Switch label="Enable feature" />);
    expect(screen.getByLabelText("Enable feature")).toBeInTheDocument();
  });

  it("renders with helper text", () => {
    render(<Switch label="Feature" helperText="This enables the feature" />);
    expect(screen.getByText("This enables the feature")).toBeInTheDocument();
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Switch size="sm" />);
    const container = screen
      .getByRole("switch")
      .closest('div[class*="container"]');
    expect(hasModuleClass(container as HTMLElement, "sm")).toBe(true);

    rerender(<Switch size="md" />);
    expect(
      hasModuleClass(
        screen
          .getByRole("switch")
          .closest('div[class*="container"]') as HTMLElement,
        "md",
      ),
    ).toBe(true);

    rerender(<Switch size="lg" />);
    expect(
      hasModuleClass(
        screen
          .getByRole("switch")
          .closest('div[class*="container"]') as HTMLElement,
        "lg",
      ),
    ).toBe(true);
  });

  it("can be checked", () => {
    render(<Switch defaultChecked />);
    expect(screen.getByRole("switch")).toBeChecked();
  });

  it("can be disabled", () => {
    render(<Switch disabled />);
    expect(screen.getByRole("switch")).toBeDisabled();
  });

  it("calls onChange when clicked", () => {
    const handleChange = vi.fn();
    render(<Switch onChange={handleChange} />);

    fireEvent.click(screen.getByRole("switch"));
    expect(handleChange).toHaveBeenCalled();
  });

  it("toggles checked state when clicked", () => {
    render(<Switch />);
    const switchEl = screen.getByRole("switch");

    expect(switchEl).not.toBeChecked();
    fireEvent.click(switchEl);
    expect(switchEl).toBeChecked();
    fireEvent.click(switchEl);
    expect(switchEl).not.toBeChecked();
  });

  it("is disabled when disabled prop is set", () => {
    render(<Switch disabled />);
    expect(screen.getByRole("switch")).toBeDisabled();
  });

  it('has role="switch"', () => {
    render(<Switch />);
    expect(screen.getByRole("switch")).toBeInTheDocument();
  });

  it("forwards ref to input element", () => {
    const ref = vi.fn();
    render(<Switch ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });
});

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Checkbox, CheckboxGroup } from "./Checkbox";
import { hasModuleClass } from "../../test/utils";

describe("Checkbox", () => {
  it("renders a checkbox input", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("renders with label", () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByLabelText("Accept terms")).toBeInTheDocument();
  });

  it("renders with helper text", () => {
    render(<Checkbox label="Option" helperText="This is helper text" />);
    expect(screen.getByText("This is helper text")).toBeInTheDocument();
  });

  it("renders with error message", () => {
    render(<Checkbox label="Option" error="This field is required" />);
    expect(screen.getByText("This field is required")).toBeInTheDocument();
  });

  it("shows error instead of helper text when both provided", () => {
    render(<Checkbox label="Option" helperText="Helper" error="Error" />);
    expect(screen.getByText("Error")).toBeInTheDocument();
    expect(screen.queryByText("Helper")).not.toBeInTheDocument();
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Checkbox size="sm" />);
    const container = screen
      .getByRole("checkbox")
      .closest('div[class*="container"]');
    expect(hasModuleClass(container as HTMLElement, "sm")).toBe(true);

    rerender(<Checkbox size="md" />);
    expect(
      hasModuleClass(
        screen
          .getByRole("checkbox")
          .closest('div[class*="container"]') as HTMLElement,
        "md",
      ),
    ).toBe(true);

    rerender(<Checkbox size="lg" />);
    expect(
      hasModuleClass(
        screen
          .getByRole("checkbox")
          .closest('div[class*="container"]') as HTMLElement,
        "lg",
      ),
    ).toBe(true);
  });

  it("can be checked", () => {
    render(<Checkbox defaultChecked />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("can be disabled", () => {
    render(<Checkbox disabled />);
    expect(screen.getByRole("checkbox")).toBeDisabled();
  });

  it("supports indeterminate state", () => {
    render(<Checkbox indeterminate />);
    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox.indeterminate).toBe(true);
  });

  it("calls onChange when clicked", () => {
    const handleChange = vi.fn();
    render(<Checkbox onChange={handleChange} />);

    fireEvent.click(screen.getByRole("checkbox"));
    expect(handleChange).toHaveBeenCalled();
  });

  it("toggles checked state when clicked", () => {
    render(<Checkbox />);
    const checkbox = screen.getByRole("checkbox");

    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it("is disabled when disabled prop is set", () => {
    render(<Checkbox disabled />);
    expect(screen.getByRole("checkbox")).toBeDisabled();
  });

  it("has correct aria-invalid when error", () => {
    render(<Checkbox error="Error" />);
    expect(screen.getByRole("checkbox")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("forwards ref to input element", () => {
    const ref = vi.fn();
    render(<Checkbox ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });
});

describe("CheckboxGroup", () => {
  it("renders children", () => {
    render(
      <CheckboxGroup label="Options">
        <Checkbox label="Option 1" />
        <Checkbox label="Option 2" />
      </CheckboxGroup>,
    );

    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("renders group label", () => {
    render(
      <CheckboxGroup label="Select options">
        <Checkbox label="Option" />
      </CheckboxGroup>,
    );

    expect(screen.getByText("Select options")).toBeInTheDocument();
  });

  it("renders helper text", () => {
    render(
      <CheckboxGroup label="Options" helperText="Select at least one">
        <Checkbox label="Option" />
      </CheckboxGroup>,
    );

    expect(screen.getByText("Select at least one")).toBeInTheDocument();
  });

  it("renders error message", () => {
    render(
      <CheckboxGroup label="Options" error="Required">
        <Checkbox label="Option" />
      </CheckboxGroup>,
    );

    expect(screen.getByText("Required")).toBeInTheDocument();
  });

  it("applies direction classes", () => {
    const { rerender } = render(
      <CheckboxGroup label="Options" direction="vertical" data-testid="group">
        <Checkbox label="Option" />
      </CheckboxGroup>,
    );

    const fieldset = screen.getByRole("group");
    expect(hasModuleClass(fieldset, "group-vertical")).toBe(true);

    rerender(
      <CheckboxGroup label="Options" direction="horizontal" data-testid="group">
        <Checkbox label="Option" />
      </CheckboxGroup>,
    );
    expect(hasModuleClass(screen.getByRole("group"), "group-horizontal")).toBe(
      true,
    );
  });
});

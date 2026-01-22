import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Radio, RadioGroup } from "./Radio";
import { hasModuleClass } from "../../test/utils";

describe("Radio", () => {
  it("renders a radio input", () => {
    render(<Radio />);
    expect(screen.getByRole("radio")).toBeInTheDocument();
  });

  it("renders with label", () => {
    render(<Radio label="Option 1" />);
    expect(screen.getByLabelText("Option 1")).toBeInTheDocument();
  });

  it("renders with helper text", () => {
    render(<Radio label="Option" helperText="This is helper text" />);
    expect(screen.getByText("This is helper text")).toBeInTheDocument();
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Radio size="sm" />);
    const container = screen
      .getByRole("radio")
      .closest('div[class*="container"]');
    expect(hasModuleClass(container as HTMLElement, "sm")).toBe(true);

    rerender(<Radio size="md" />);
    expect(
      hasModuleClass(
        screen
          .getByRole("radio")
          .closest('div[class*="container"]') as HTMLElement,
        "md",
      ),
    ).toBe(true);

    rerender(<Radio size="lg" />);
    expect(
      hasModuleClass(
        screen
          .getByRole("radio")
          .closest('div[class*="container"]') as HTMLElement,
        "lg",
      ),
    ).toBe(true);
  });

  it("can be checked", () => {
    render(<Radio defaultChecked />);
    expect(screen.getByRole("radio")).toBeChecked();
  });

  it("can be disabled", () => {
    render(<Radio disabled />);
    expect(screen.getByRole("radio")).toBeDisabled();
  });

  it("calls onChange when clicked", () => {
    const handleChange = vi.fn();
    render(<Radio onChange={handleChange} />);

    fireEvent.click(screen.getByRole("radio"));
    expect(handleChange).toHaveBeenCalled();
  });

  it("forwards ref to input element", () => {
    const ref = vi.fn();
    render(<Radio ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });
});

describe("RadioGroup", () => {
  it("renders children", () => {
    render(
      <RadioGroup name="options" label="Options">
        <Radio label="Option 1" value="1" />
        <Radio label="Option 2" value="2" />
      </RadioGroup>,
    );

    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("renders group label", () => {
    render(
      <RadioGroup name="options" label="Select an option">
        <Radio label="Option" value="1" />
      </RadioGroup>,
    );

    expect(screen.getByText("Select an option")).toBeInTheDocument();
  });

  it("renders helper text", () => {
    render(
      <RadioGroup name="options" label="Options" helperText="Choose one">
        <Radio label="Option" value="1" />
      </RadioGroup>,
    );

    expect(screen.getByText("Choose one")).toBeInTheDocument();
  });

  it("renders error message", () => {
    render(
      <RadioGroup name="options" label="Options" error="Required">
        <Radio label="Option" value="1" />
      </RadioGroup>,
    );

    expect(screen.getByText("Required")).toBeInTheDocument();
  });

  it("applies direction classes", () => {
    const { rerender } = render(
      <RadioGroup name="options" label="Options" direction="vertical">
        <Radio label="Option" value="1" />
      </RadioGroup>,
    );

    const fieldset = screen.getByRole("radiogroup");
    expect(hasModuleClass(fieldset, "group-vertical")).toBe(true);

    rerender(
      <RadioGroup name="options" label="Options" direction="horizontal">
        <Radio label="Option" value="1" />
      </RadioGroup>,
    );
    expect(
      hasModuleClass(screen.getByRole("radiogroup"), "group-horizontal"),
    ).toBe(true);
  });

  it("controls radio selection via value prop", () => {
    render(
      <RadioGroup name="options" value="2">
        <Radio label="Option 1" value="1" />
        <Radio label="Option 2" value="2" />
      </RadioGroup>,
    );

    expect(screen.getByLabelText("Option 1")).not.toBeChecked();
    expect(screen.getByLabelText("Option 2")).toBeChecked();
  });

  it("calls onChange when radio is selected", () => {
    const handleChange = vi.fn();
    render(
      <RadioGroup name="options" value="1" onChange={handleChange}>
        <Radio label="Option 1" value="1" />
        <Radio label="Option 2" value="2" />
      </RadioGroup>,
    );

    fireEvent.click(screen.getByLabelText("Option 2"));
    expect(handleChange).toHaveBeenCalledWith("2");
  });

  it("disables all radios when group is disabled", () => {
    render(
      <RadioGroup name="options" disabled>
        <Radio label="Option 1" value="1" />
        <Radio label="Option 2" value="2" />
      </RadioGroup>,
    );

    expect(screen.getByLabelText("Option 1")).toBeDisabled();
    expect(screen.getByLabelText("Option 2")).toBeDisabled();
  });

  it("applies size to all radios", () => {
    render(
      <RadioGroup name="options" size="lg">
        <Radio label="Option 1" value="1" />
        <Radio label="Option 2" value="2" />
      </RadioGroup>,
    );

    const radios = screen.getAllByRole("radio");
    radios.forEach((radio) => {
      const container = radio.closest('div[class*="container"]');
      expect(hasModuleClass(container as HTMLElement, "lg")).toBe(true);
    });
  });
});

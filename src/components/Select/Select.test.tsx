import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Select } from "./Select";
import { hasModuleClass } from "../../test/utils";

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "disabled", label: "Disabled Option", disabled: true },
];

describe("Select", () => {
  it("renders a combobox", () => {
    render(<Select options={options} />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("renders with placeholder", () => {
    render(<Select options={options} placeholder="Choose a fruit" />);
    expect(screen.getByText("Choose a fruit")).toBeInTheDocument();
  });

  it("renders with label", () => {
    render(<Select options={options} label="Fruit" />);
    expect(screen.getByText("Fruit")).toBeInTheDocument();
  });

  it("renders with helper text", () => {
    render(<Select options={options} helperText="Select your favorite" />);
    expect(screen.getByText("Select your favorite")).toBeInTheDocument();
  });

  it("renders with error message", () => {
    render(<Select options={options} error="Selection required" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Selection required");
  });

  it("opens dropdown on click", () => {
    render(<Select options={options} />);

    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("shows all options when opened", () => {
    render(<Select options={options} />);

    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Banana")).toBeInTheDocument();
    expect(screen.getByText("Cherry")).toBeInTheDocument();
  });

  it("closes dropdown on option select", () => {
    render(<Select options={options} />);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByText("Apple"));

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("displays selected value", () => {
    render(<Select options={options} value="banana" />);
    expect(screen.getByText("Banana")).toBeInTheDocument();
  });

  it("calls onChange when option is selected", () => {
    const handleChange = vi.fn();
    render(<Select options={options} onChange={handleChange} />);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByText("Apple"));

    expect(handleChange).toHaveBeenCalledWith("apple");
  });

  it("does not select disabled options", () => {
    const handleChange = vi.fn();
    render(<Select options={options} onChange={handleChange} />);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByText("Disabled Option"));

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Select options={options} size="sm" />);
    expect(hasModuleClass(screen.getByRole("combobox"), "sm")).toBe(true);

    rerender(<Select options={options} size="md" />);
    expect(hasModuleClass(screen.getByRole("combobox"), "md")).toBe(true);

    rerender(<Select options={options} size="lg" />);
    expect(hasModuleClass(screen.getByRole("combobox"), "lg")).toBe(true);
  });

  it("applies disabled state", () => {
    render(<Select options={options} disabled />);
    const combobox = screen.getByRole("combobox");

    expect(combobox).toHaveAttribute("tabIndex", "-1");
    expect(hasModuleClass(combobox, "disabled")).toBe(true);
  });

  it("does not open when disabled", () => {
    render(<Select options={options} disabled />);

    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("applies error state", () => {
    render(<Select options={options} error="Error" />);
    const combobox = screen.getByRole("combobox");

    expect(combobox).toHaveAttribute("aria-invalid", "true");
    expect(hasModuleClass(combobox, "error")).toBe(true);
  });

  it("opens on Enter key", () => {
    render(<Select options={options} />);

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("opens on Space key", () => {
    render(<Select options={options} />);

    fireEvent.keyDown(screen.getByRole("combobox"), { key: " " });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("opens on ArrowDown key", () => {
    render(<Select options={options} />);

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("closes on Escape key", () => {
    render(<Select options={options} />);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("shows search input when searchable", () => {
    render(<Select options={options} searchable />);

    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("filters options based on search", () => {
    render(<Select options={options} searchable />);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "app" } });

    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.queryByText("Banana")).not.toBeInTheDocument();
  });

  it("shows no options message when search has no results", () => {
    render(<Select options={options} searchable />);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "xyz" } });

    expect(screen.getByText("No options found")).toBeInTheDocument();
  });

  it("applies fullWidth class", () => {
    render(<Select options={options} fullWidth />);
    const container = screen
      .getByRole("combobox")
      .closest('div[class*="container"]');
    expect(hasModuleClass(container as HTMLElement, "fullWidth")).toBe(true);
  });

  it("has correct ARIA attributes", () => {
    render(<Select options={options} label="Fruit" />);
    const combobox = screen.getByRole("combobox");

    expect(combobox).toHaveAttribute("aria-expanded", "false");
    expect(combobox).toHaveAttribute("aria-haspopup", "listbox");
  });

  it("updates aria-expanded when opened", () => {
    render(<Select options={options} />);
    const combobox = screen.getByRole("combobox");

    fireEvent.click(combobox);
    expect(combobox).toHaveAttribute("aria-expanded", "true");
  });
});

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Input } from "./Input";
import { hasModuleClass } from "../../test/utils";

describe("Input", () => {
  it("renders an input element", () => {
    render(<Input />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("renders with placeholder", () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument();
  });

  it("renders with label", () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("renders with helper text", () => {
    render(<Input helperText="This is helper text" />);
    expect(screen.getByText("This is helper text")).toBeInTheDocument();
  });

  it("renders with error message", () => {
    render(<Input error="This field is required" />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "This field is required",
    );
  });

  it("shows error instead of helper text when both provided", () => {
    render(<Input helperText="Helper" error="Error" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Error");
    expect(screen.queryByText("Helper")).not.toBeInTheDocument();
  });

  it("renders different input types", () => {
    const { rerender } = render(<Input type="email" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("type", "email");

    rerender(<Input type="password" />);
    // Password inputs don't have textbox role
    expect(document.querySelector("input")).toHaveAttribute("type", "password");

    rerender(<Input type="number" />);
    expect(screen.getByRole("spinbutton")).toHaveAttribute("type", "number");
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Input size="sm" />);
    const wrapper = screen.getByRole("textbox").parentElement;
    expect(hasModuleClass(wrapper!, "sm")).toBe(true);

    rerender(<Input size="md" />);
    expect(
      hasModuleClass(screen.getByRole("textbox").parentElement!, "md"),
    ).toBe(true);

    rerender(<Input size="lg" />);
    expect(
      hasModuleClass(screen.getByRole("textbox").parentElement!, "lg"),
    ).toBe(true);
  });

  it("applies disabled state", () => {
    render(<Input disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("applies error state", () => {
    render(<Input error="Error message" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("calls onChange when typing", () => {
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "test" },
    });
    expect(handleChange).toHaveBeenCalled();
  });

  it("calls onFocus when focused", () => {
    const handleFocus = vi.fn();
    render(<Input onFocus={handleFocus} />);

    fireEvent.focus(screen.getByRole("textbox"));
    expect(handleFocus).toHaveBeenCalled();
  });

  it("calls onBlur when blurred", () => {
    const handleBlur = vi.fn();
    render(<Input onBlur={handleBlur} />);

    const input = screen.getByRole("textbox");
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(handleBlur).toHaveBeenCalled();
  });

  it("renders left icon", () => {
    render(<Input leftIcon={<span data-testid="left-icon">🔍</span>} />);
    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
  });

  it("renders right icon", () => {
    render(<Input rightIcon={<span data-testid="right-icon">✓</span>} />);
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();
  });

  it("associates label with input via id", () => {
    render(<Input label="Username" id="username-input" />);
    const input = screen.getByRole("textbox");
    const label = screen.getByText("Username");

    expect(input).toHaveAttribute("id", "username-input");
    expect(label).toHaveAttribute("for", "username-input");
  });

  it("associates error message with input via aria-describedby", () => {
    render(<Input error="Required field" id="test-input" />);
    const input = screen.getByRole("textbox");

    expect(input).toHaveAttribute("aria-describedby", "test-input-error");
    expect(screen.getByRole("alert")).toHaveAttribute("id", "test-input-error");
  });

  it("associates helper text with input via aria-describedby", () => {
    render(<Input helperText="Enter your email" id="test-input" />);
    const input = screen.getByRole("textbox");

    expect(input).toHaveAttribute("aria-describedby", "test-input-helper");
  });

  it("applies fullWidth class", () => {
    render(<Input fullWidth />);
    const container = screen
      .getByRole("textbox")
      .closest('div[class*="container"]');
    expect(hasModuleClass(container as HTMLElement, "fullWidth")).toBe(true);
  });

  it("forwards ref to input element", () => {
    const ref = vi.fn();
    render(<Input ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });
});

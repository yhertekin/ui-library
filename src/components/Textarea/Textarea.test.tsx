import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Textarea } from "./Textarea";
import { hasModuleClass } from "../../test/utils";

describe("Textarea", () => {
  it("renders a textarea element", () => {
    render(<Textarea />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("renders with placeholder", () => {
    render(<Textarea placeholder="Enter text" />);
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument();
  });

  it("renders with label", () => {
    render(<Textarea label="Description" />);
    expect(screen.getByLabelText("Description")).toBeInTheDocument();
  });

  it("renders with helper text", () => {
    render(<Textarea helperText="This is helper text" />);
    expect(screen.getByText("This is helper text")).toBeInTheDocument();
  });

  it("renders with error message", () => {
    render(<Textarea error="This field is required" />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "This field is required",
    );
  });

  it("shows error instead of helper text when both provided", () => {
    render(<Textarea helperText="Helper" error="Error" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Error");
    expect(screen.queryByText("Helper")).not.toBeInTheDocument();
  });

  it("shows character count when showCount is true", () => {
    render(<Textarea showCount defaultValue="Hello" />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("shows character count with maxLength", () => {
    render(<Textarea maxLength={100} defaultValue="Hello" />);
    expect(screen.getByText("5/100")).toBeInTheDocument();
  });

  it("updates character count on input", () => {
    render(<Textarea showCount />);
    const textarea = screen.getByRole("textbox");

    fireEvent.change(textarea, { target: { value: "Hello World" } });
    expect(screen.getByText("11")).toBeInTheDocument();
  });

  it("applies limit style when at maxLength", () => {
    render(<Textarea maxLength={5} defaultValue="Hello" />);
    const countElement = screen.getByText("5/5");
    expect(hasModuleClass(countElement, "charCountLimit")).toBe(true);
  });

  it("applies resize classes correctly", () => {
    const { rerender } = render(<Textarea resize="none" />);
    expect(hasModuleClass(screen.getByRole("textbox"), "resize-none")).toBe(
      true,
    );

    rerender(<Textarea resize="vertical" />);
    expect(hasModuleClass(screen.getByRole("textbox"), "resize-vertical")).toBe(
      true,
    );

    rerender(<Textarea resize="horizontal" />);
    expect(
      hasModuleClass(screen.getByRole("textbox"), "resize-horizontal"),
    ).toBe(true);

    rerender(<Textarea resize="both" />);
    expect(hasModuleClass(screen.getByRole("textbox"), "resize-both")).toBe(
      true,
    );
  });

  it("applies disabled state", () => {
    render(<Textarea disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("applies error state", () => {
    render(<Textarea error="Error message" />);
    const textarea = screen.getByRole("textbox");
    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(hasModuleClass(textarea, "error")).toBe(true);
  });

  it("calls onChange when typing", () => {
    const handleChange = vi.fn();
    render(<Textarea onChange={handleChange} />);

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "test" },
    });
    expect(handleChange).toHaveBeenCalled();
  });

  it("applies autoGrow class", () => {
    render(<Textarea autoGrow />);
    expect(hasModuleClass(screen.getByRole("textbox"), "autoGrow")).toBe(true);
  });

  it("sets initial rows based on minRows when autoGrow", () => {
    render(<Textarea autoGrow minRows={5} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "5");
  });

  it("associates label with textarea via id", () => {
    render(<Textarea label="Message" id="message-input" />);
    const textarea = screen.getByRole("textbox");
    const label = screen.getByText("Message");

    expect(textarea).toHaveAttribute("id", "message-input");
    expect(label).toHaveAttribute("for", "message-input");
  });

  it("associates error message with textarea via aria-describedby", () => {
    render(<Textarea error="Required field" id="test-input" />);
    const textarea = screen.getByRole("textbox");

    expect(textarea).toHaveAttribute("aria-describedby", "test-input-error");
    expect(screen.getByRole("alert")).toHaveAttribute("id", "test-input-error");
  });

  it("applies fullWidth class", () => {
    render(<Textarea fullWidth />);
    const container = screen
      .getByRole("textbox")
      .closest('div[class*="container"]');
    expect(hasModuleClass(container as HTMLElement, "fullWidth")).toBe(true);
  });

  it("forwards ref to textarea element", () => {
    const ref = vi.fn();
    render(<Textarea ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });
});

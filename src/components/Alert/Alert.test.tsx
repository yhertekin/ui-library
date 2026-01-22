import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Alert } from "./Alert";
import { hasModuleClass } from "../../test/utils";

describe("Alert", () => {
  it("renders children", () => {
    render(<Alert>Alert Message</Alert>);
  });

  it("renders with alert role", () => {
    render(<Alert>Alert Message</Alert>);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders title when provided", () => {
    render(<Alert title="Alert Title">Alert Message</Alert>);
    expect(screen.getByText("Alert Title")).toBeInTheDocument();
  });

  it("applies variant classes correctly", () => {
    const { rerender } = render(<Alert variant="info">Message</Alert>);
    expect(hasModuleClass(screen.getByRole("alert"), "info")).toBe(true);

    rerender(<Alert variant="success">Message</Alert>);
    expect(hasModuleClass(screen.getByRole("alert"), "success")).toBe(true);

    rerender(<Alert variant="warning">Message</Alert>);
    expect(hasModuleClass(screen.getByRole("alert"), "warning")).toBe(true);

    rerender(<Alert variant="error">Message</Alert>);
    expect(hasModuleClass(screen.getByRole("alert"), "error")).toBe(true);
  });

  it("shows icon by default", () => {
    render(<Alert variant="success">Message</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert.querySelector("svg")).toBeInTheDocument();
  });

  it("hides icon when showIcon is false", () => {
    render(
      <Alert variant="success" showIcon={false}>
        Message
      </Alert>,
    );
    const alert = screen.getByRole("alert");
    expect(alert.querySelector("svg")).not.toBeInTheDocument();
  });

  it("renders custom icon", () => {
    render(
      <Alert icon={<span data-testid="custom-icon">★</span>}>Message</Alert>,
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders no icon when icon is null", () => {
    render(<Alert icon={null}>Message</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert.querySelector("svg")).not.toBeInTheDocument();
  });

  it("does not show dismiss button by default", () => {
    render(<Alert>Message</Alert>);
    expect(screen.queryByLabelText("Dismiss alert")).not.toBeInTheDocument();
  });

  it("shows dismiss button when dismissible", () => {
    render(<Alert dismissible>Message</Alert>);
    expect(screen.getByLabelText("Dismiss alert")).toBeInTheDocument();
  });

  it("hides alert when dismiss button is clicked", () => {
    render(<Alert dismissible>Message</Alert>);

    fireEvent.click(screen.getByLabelText("Dismiss alert"));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("calls onDismiss when dismissed", () => {
    const onDismiss = vi.fn();
    render(
      <Alert dismissible onDismiss={onDismiss}>
        Message
      </Alert>,
    );

    fireEvent.click(screen.getByLabelText("Dismiss alert"));

    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("renders action element", () => {
    render(
      <Alert action={<button data-testid="action-btn">Action</button>}>
        Message
      </Alert>,
    );
    expect(screen.getByTestId("action-btn")).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    render(<Alert className="custom-class">Message</Alert>);
    expect(screen.getByRole("alert")).toHaveClass("custom-class");
  });
});

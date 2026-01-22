import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Card } from "./Card";
import { hasModuleClass } from "../../test/utils";

describe("Card", () => {
  it("renders children correctly", () => {
    render(
      <Card>
        <Card.Body>Card content</Card.Body>
      </Card>,
    );
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("renders with header, body, and footer", () => {
    render(
      <Card>
        <Card.Header title="Title" subtitle="Subtitle" />
        <Card.Body>Body content</Card.Body>
        <Card.Footer>Footer content</Card.Footer>
      </Card>,
    );

    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Subtitle")).toBeInTheDocument();
    expect(screen.getByText("Body content")).toBeInTheDocument();
    expect(screen.getByText("Footer content")).toBeInTheDocument();
  });

  it("applies variant classes correctly", () => {
    const { rerender } = render(
      <Card variant="default" data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("card"), "default")).toBe(true);

    rerender(
      <Card variant="elevated" data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("card"), "elevated")).toBe(true);

    rerender(
      <Card variant="outlined" data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("card"), "outlined")).toBe(true);
  });

  it("applies padding classes correctly", () => {
    const { rerender } = render(
      <Card padding="none" data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("card"), "padding-none")).toBe(
      true,
    );

    rerender(
      <Card padding="sm" data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("card"), "padding-sm")).toBe(true);

    rerender(
      <Card padding="lg" data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("card"), "padding-lg")).toBe(true);
  });

  it("applies clickable class and role", () => {
    render(
      <Card clickable data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );

    const card = screen.getByTestId("card");
    expect(hasModuleClass(card, "clickable")).toBe(true);
    expect(card).toHaveAttribute("role", "button");
    expect(card).toHaveAttribute("tabIndex", "0");
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(
      <Card clickable onClick={handleClick} data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );

    fireEvent.click(screen.getByTestId("card"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick when Enter key is pressed", () => {
    const handleClick = vi.fn();
    render(
      <Card clickable onClick={handleClick} data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );

    fireEvent.keyDown(screen.getByTestId("card"), { key: "Enter" });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick when Space key is pressed", () => {
    const handleClick = vi.fn();
    render(
      <Card clickable onClick={handleClick} data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );

    fireEvent.keyDown(screen.getByTestId("card"), { key: " " });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders header with title only", () => {
    render(
      <Card>
        <Card.Header title="Just Title" />
      </Card>,
    );
    expect(screen.getByText("Just Title")).toBeInTheDocument();
  });

  it("renders header with action", () => {
    render(
      <Card>
        <Card.Header
          title="Title"
          action={<button data-testid="action-btn">Action</button>}
        />
      </Card>,
    );
    expect(screen.getByTestId("action-btn")).toBeInTheDocument();
  });

  it("renders header with custom children", () => {
    render(
      <Card>
        <Card.Header>
          <span data-testid="custom-header">Custom Header Content</span>
        </Card.Header>
      </Card>,
    );
    expect(screen.getByTestId("custom-header")).toBeInTheDocument();
  });

  it("applies footer alignment classes", () => {
    const { rerender } = render(
      <Card>
        <Card.Footer align="left" data-testid="footer">
          Footer
        </Card.Footer>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("footer"), "align-left")).toBe(
      true,
    );

    rerender(
      <Card>
        <Card.Footer align="center" data-testid="footer">
          Footer
        </Card.Footer>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("footer"), "align-center")).toBe(
      true,
    );

    rerender(
      <Card>
        <Card.Footer align="between" data-testid="footer">
          Footer
        </Card.Footer>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("footer"), "align-between")).toBe(
      true,
    );
  });

  it("applies fullWidth class", () => {
    render(
      <Card fullWidth data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(hasModuleClass(screen.getByTestId("card"), "fullWidth")).toBe(true);
  });

  it("accepts custom className", () => {
    render(
      <Card className="custom-class" data-testid="card">
        <Card.Body>Content</Card.Body>
      </Card>,
    );
    expect(screen.getByTestId("card")).toHaveClass("custom-class");
  });
});

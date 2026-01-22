import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge";
import { hasModuleClass } from "../../test/utils";

describe("Badge", () => {
  it("renders children correctly", () => {
    render(<Badge>content</Badge>);
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("renders as span element", () => {
    render(<Badge data-testid="badge">content</Badge>);
    expect(screen.getByTestId("badge").tagName).toBe("SPAN");
  });

  it("applies variant classes correctly", () => {
    const { rerender } = render(
      <Badge variant="default" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "default")).toBe(true);

    rerender(
      <Badge variant="primary" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "primary")).toBe(true);

    rerender(
      <Badge variant="success" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "success")).toBe(true);

    rerender(
      <Badge variant="warning" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "warning")).toBe(true);

    rerender(
      <Badge variant="danger" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "danger")).toBe(true);

    rerender(
      <Badge variant="info" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "info")).toBe(true);
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(
      <Badge size="sm" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "sm")).toBe(true);

    rerender(
      <Badge size="md" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "md")).toBe(true);

    rerender(
      <Badge size="lg" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "lg")).toBe(true);
  });

  it("applies pill class", () => {
    render(
      <Badge pill data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "pill")).toBe(true);
  });

  it("applies outline class", () => {
    render(
      <Badge outline data-testid="badge">
        Badge
      </Badge>,
    );
    expect(hasModuleClass(screen.getByTestId("badge"), "outline")).toBe(true);
  });

  it("applies dot class and hides from accessibility", () => {
    render(<Badge dot data-testid="badge" />);
    const badge = screen.getByTestId("badge");
    expect(hasModuleClass(badge, "dot")).toBe(true);
    expect(badge).toHaveAttribute("aria-hidden", "true");
  });

  it("accepts custom className", () => {
    render(
      <Badge className="custom-class" data-testid="badge">
        Badge
      </Badge>,
    );
    expect(screen.getByTestId("badge")).toHaveClass("custom-class");
  });
});

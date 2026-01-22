import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Container } from "./Container";
import { hasModuleClass } from "../../test/utils";

describe("Container", () => {
  it("renders children correctly", () => {
    render(<Container>Content</Container>);
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("renders as div by default", () => {
    render(<Container data-testid="container">Content</Container>);
    expect(screen.getByTestId("container").tagName).toBe("DIV");
  });

  it("renders as different elements", () => {
    const { rerender } = render(
      <Container as="section" data-testid="container">
        Content
      </Container>,
    );
    expect(screen.getByTestId("container").tagName).toBe("SECTION");

    rerender(
      <Container as="article" data-testid="container">
        Content
      </Container>,
    );
    expect(screen.getByTestId("container").tagName).toBe("ARTICLE");

    rerender(
      <Container as="main" data-testid="container">
        Content
      </Container>,
    );
    expect(screen.getByTestId("container").tagName).toBe("MAIN");
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(
      <Container size="sm" data-testid="container">
        Content
      </Container>,
    );
    expect(hasModuleClass(screen.getByTestId("container"), "sm")).toBe(true);

    rerender(
      <Container size="md" data-testid="container">
        Content
      </Container>,
    );
    expect(hasModuleClass(screen.getByTestId("container"), "md")).toBe(true);

    rerender(
      <Container size="lg" data-testid="container">
        Content
      </Container>,
    );
    expect(hasModuleClass(screen.getByTestId("container"), "lg")).toBe(true);

    rerender(
      <Container size="xl" data-testid="container">
        Content
      </Container>,
    );
    expect(hasModuleClass(screen.getByTestId("container"), "xl")).toBe(true);

    rerender(
      <Container size="full" data-testid="container">
        Content
      </Container>,
    );
    expect(hasModuleClass(screen.getByTestId("container"), "full")).toBe(true);
  });

  it("applies centered class by default", () => {
    render(<Container data-testid="container">Content</Container>);
    expect(hasModuleClass(screen.getByTestId("container"), "centered")).toBe(
      true,
    );
  });

  it("removes centered class when centered is false", () => {
    render(
      <Container centered={false} data-testid="container">
        Content
      </Container>,
    );
    expect(hasModuleClass(screen.getByTestId("container"), "centered")).toBe(
      false,
    );
  });

  it("applies padding class by default", () => {
    render(<Container data-testid="container">Content</Container>);
    expect(hasModuleClass(screen.getByTestId("container"), "padding")).toBe(
      true,
    );
  });

  it("removes padding class when padding is false", () => {
    render(
      <Container padding={false} data-testid="container">
        Content
      </Container>,
    );
    expect(hasModuleClass(screen.getByTestId("container"), "padding")).toBe(
      false,
    );
  });

  it("accepts custom className", () => {
    render(
      <Container className="custom-class" data-testid="container">
        Content
      </Container>,
    );
    expect(screen.getByTestId("container")).toHaveClass("custom-class");
  });
});

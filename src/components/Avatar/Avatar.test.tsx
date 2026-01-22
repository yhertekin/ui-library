import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar } from "./Avatar";
import { hasModuleClass } from "../../test/utils";

describe("Avatar", () => {
  it("renders with image", () => {
    render(<Avatar src="./test.jpg" alt="Test User" data-testid="avatar" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "./test.jpg");
    expect(img).toHaveAttribute("alt", "Test User");
  });

  it("renders initials when name is provided without image", () => {
    render(<Avatar name="John Doe" data-testid="avatar" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("renders single name initials correctly", () => {
    render(<Avatar name="John" data-testid="avatar" />);
    expect(screen.getByText("JO")).toBeInTheDocument();
  });

  it("render fallback when no image or name", () => {
    render(<Avatar data-testid="avatar" />);
    const avatar = screen.getByTestId("avatar");
    expect(avatar.querySelector("svg")).toBeInTheDocument();
  });

  it("renders custom fallback", () => {
    render(<Avatar fallback={<span data-testid="custom-fallback">?</span>} />);
    expect(screen.getByTestId("custom-fallback")).toBeInTheDocument();
  });

  it("shows initials on image error", () => {
    render(<Avatar src="/broken.jpg" name="John Doe" data-testid="avatar" />);
    const img = screen.getByRole("img");
    fireEvent.error(img);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("applies size classes correctly", () => {
    const { rerender } = render(<Avatar size="xs" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "xs")).toBe(true);

    rerender(<Avatar size="sm" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "sm")).toBe(true);

    rerender(<Avatar size="md" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "md")).toBe(true);

    rerender(<Avatar size="lg" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "lg")).toBe(true);

    rerender(<Avatar size="xl" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "xl")).toBe(true);

    rerender(<Avatar size="xxl" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "xxl")).toBe(true);
  });

  it("applies shape classes correctly", () => {
    const { rerender } = render(<Avatar shape="circle" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "circle")).toBe(true);

    rerender(<Avatar shape="square" data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "square")).toBe(true);
  });

  it("renders status indicator", () => {
    render(<Avatar status="online" data-testid="avatar" />);
    const avatar = screen.getByTestId("avatar");
    const status = avatar.querySelector('[class*="status"]');
    expect(status).toBeInTheDocument();
  });

  it("applies bordered class", () => {
    render(<Avatar bordered data-testid="avatar" />);
    expect(hasModuleClass(screen.getByTestId("avatar"), "bordered")).toBe(true);
  });

  it("accepts custom className", () => {
    render(<Avatar className="custom-class" data-testid="avatar" />);
    expect(screen.getByTestId("avatar")).toHaveClass("custom-class");
  });
});

describe("Avatar.Group", () => {
  it("renders all avatars", () => {
    render(
      <Avatar.Group>
        <Avatar name="User 1" />
        <Avatar name="User 2" />
        <Avatar name="User 3" />
      </Avatar.Group>,
    );
    expect(screen.getByText("U1")).toBeInTheDocument();
    expect(screen.getByText("U2")).toBeInTheDocument();
    expect(screen.getByText("U3")).toBeInTheDocument();
  });

  it("limits visible avatars with max prop", () => {
    render(
      <Avatar.Group max={2}>
        <Avatar name="User 1" />
        <Avatar name="User 2" />
        <Avatar name="User 3" />
        <Avatar name="User 4" />
      </Avatar.Group>,
    );
    expect(screen.getByText("U1")).toBeInTheDocument();
    expect(screen.getByText("U2")).toBeInTheDocument();
    expect(screen.queryByText("U3")).not.toBeInTheDocument();
    expect(screen.getByText("+2")).toBeInTheDocument();
  });

  it("applies size to all avatars", () => {
    render(
      <Avatar.Group size="lg" data-testid="group">
        <Avatar name="User 1" data-testid="avatar1" />
        <Avatar name="User 2" data-testid="avatar2" />
      </Avatar.Group>,
    );
    expect(hasModuleClass(screen.getByTestId("avatar1"), "lg")).toBe(true);
    expect(hasModuleClass(screen.getByTestId("avatar2"), "lg")).toBe(true);
  });
});

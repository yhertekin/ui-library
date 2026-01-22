import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Modal } from "./Modal";

describe("Modal", () => {
  const onClose = vi.fn();

  beforeEach(() => {
    onClose.mockClear();
  });

  afterEach(() => {
    document.body.style.overflow = "";
  });

  it("renders when isOpen is true", () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Modal content</p>
      </Modal>,
    );
    expect(screen.getByText("Modal content")).toBeInTheDocument();
  });

  it("does not render when isOpen is false", () => {
    render(
      <Modal isOpen={false} onClose={onClose}>
        <p>Modal content</p>
      </Modal>,
    );
    expect(screen.queryByText("Modal content")).not.toBeInTheDocument();
  });

  it("renders title when provided", () => {
    render(
      <Modal isOpen={true} onClose={onClose} title="Test Title">
        <p>Content</p>
      </Modal>,
    );
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders close button by default", () => {
    render(
      <Modal isOpen={true} onClose={onClose} title="Title">
        <p>Content</p>
      </Modal>,
    );
    expect(screen.getByLabelText("Close modal")).toBeInTheDocument();
  });

  it("hides close button when showCloseButton is false", () => {
    render(
      <Modal
        isOpen={true}
        onClose={onClose}
        title="Title"
        showCloseButton={false}
      >
        <p>Content</p>
      </Modal>,
    );
    expect(screen.queryByLabelText("Close modal")).not.toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    render(
      <Modal isOpen={true} onClose={onClose} title="Title">
        <p>Content</p>
      </Modal>,
    );
    fireEvent.click(screen.getByLabelText("Close modal"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Escape is pressed", () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose on Escape when closeOnEscape is false", () => {
    render(
      <Modal isOpen={true} onClose={onClose} closeOnEscape={false}>
        <p>Content</p>
      </Modal>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled();
  });

  it("calls onClose when overlay is clicked", () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );
    // Click on the overlay (the presentation role element)
    const overlay = screen.getByRole("presentation");
    fireEvent.click(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose on overlay click when closeOnOverlayClick is false", () => {
    render(
      <Modal isOpen={true} onClose={onClose} closeOnOverlayClick={false}>
        <p>Content</p>
      </Modal>,
    );
    const overlay = screen.getByRole("presentation");
    fireEvent.click(overlay);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("does not call onClose when clicking inside modal", () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );
    fireEvent.click(screen.getByText("Content"));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("has dialog role", () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("has aria-modal attribute", () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
  });

  it("has aria-labelledby when title is provided", () => {
    render(
      <Modal isOpen={true} onClose={onClose} title="Test Title">
        <p>Content</p>
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toHaveAttribute(
      "aria-labelledby",
      "modal-title",
    );
  });

  it("prevents body scroll when open", () => {
    const { unmount } = render(
      <Modal isOpen={true} onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );
    expect(document.body.style.overflow).toBe("hidden");

    unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("renders Modal.Header", () => {
    render(
      <Modal isOpen={true} onClose={onClose} showCloseButton={false}>
        <Modal.Header>Custom Header</Modal.Header>
      </Modal>,
    );
    expect(screen.getByText("Custom Header")).toBeInTheDocument();
  });

  it("renders Modal.Body", () => {
    render(
      <Modal isOpen={true} onClose={onClose} showCloseButton={false}>
        <Modal.Body>Body Content</Modal.Body>
      </Modal>,
    );
    expect(screen.getByText("Body Content")).toBeInTheDocument();
  });

  it("renders Modal.Footer", () => {
    render(
      <Modal isOpen={true} onClose={onClose} showCloseButton={false}>
        <Modal.Footer>Footer Content</Modal.Footer>
      </Modal>,
    );
    expect(screen.getByText("Footer Content")).toBeInTheDocument();
  });
});

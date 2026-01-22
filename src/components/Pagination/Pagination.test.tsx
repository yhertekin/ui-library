import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Pagination } from "./Pagination";
import { hasModuleClass } from "../../test/utils";

describe("Pagination", () => {
  it("renders pagination with page numbers", () => {
    const onChange = vi.fn();
    render(<Pagination page={1} totalPages={5} onChange={onChange} />);

    expect(screen.getByLabelText("Go to page 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Go to page 5")).toBeInTheDocument();
  });

  it("renders nothing when totalPages is 0", () => {
    const onChange = vi.fn();
    const { container } = render(
      <Pagination page={1} totalPages={0} onChange={onChange} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("marks current page as active", () => {
    const onChange = vi.fn();
    render(<Pagination page={3} totalPages={5} onChange={onChange} />);

    const currentPage = screen.getByLabelText("Go to page 3");
    expect(currentPage).toHaveAttribute("aria-current", "page");
    expect(hasModuleClass(currentPage, "active")).toBe(true);
  });

  it("calls onChange when page is clicked", () => {
    const onChange = vi.fn();
    render(<Pagination page={1} totalPages={5} onChange={onChange} />);

    fireEvent.click(screen.getByLabelText("Go to page 3"));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("calls onChange when next button is clicked", () => {
    const onChange = vi.fn();
    render(<Pagination page={2} totalPages={5} onChange={onChange} />);

    fireEvent.click(screen.getByLabelText("Go to next page"));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("calls onChange when previous button is clicked", () => {
    const onChange = vi.fn();
    render(<Pagination page={3} totalPages={5} onChange={onChange} />);

    fireEvent.click(screen.getByLabelText("Go to previous page"));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("disables previous button on first page", () => {
    const onChange = vi.fn();
    render(<Pagination page={1} totalPages={5} onChange={onChange} />);

    expect(screen.getByLabelText("Go to previous page")).toBeDisabled();
  });

  it("disables next button on last page", () => {
    const onChange = vi.fn();
    render(<Pagination page={5} totalPages={5} onChange={onChange} />);

    expect(screen.getByLabelText("Go to next page")).toBeDisabled();
  });

  it("shows first/last buttons when showFirstLast is true", () => {
    const onChange = vi.fn();
    render(
      <Pagination page={5} totalPages={10} onChange={onChange} showFirstLast />,
    );

    expect(screen.getByLabelText("Go to first page")).toBeInTheDocument();
    expect(screen.getByLabelText("Go to last page")).toBeInTheDocument();
  });

  it("calls onChange when first button is clicked", () => {
    const onChange = vi.fn();
    render(
      <Pagination page={5} totalPages={10} onChange={onChange} showFirstLast />,
    );

    fireEvent.click(screen.getByLabelText("Go to first page"));
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it("calls onChange when last button is clicked", () => {
    const onChange = vi.fn();
    render(
      <Pagination page={5} totalPages={10} onChange={onChange} showFirstLast />,
    );

    fireEvent.click(screen.getByLabelText("Go to last page"));
    expect(onChange).toHaveBeenCalledWith(10);
  });

  it("applies size classes correctly", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Pagination
        page={1}
        totalPages={5}
        onChange={onChange}
        size="sm"
        data-testid="pagination"
      />,
    );
    expect(hasModuleClass(screen.getByTestId("pagination"), "sm")).toBe(true);

    rerender(
      <Pagination
        page={1}
        totalPages={5}
        onChange={onChange}
        size="md"
        data-testid="pagination"
      />,
    );
    expect(hasModuleClass(screen.getByTestId("pagination"), "md")).toBe(true);

    rerender(
      <Pagination
        page={1}
        totalPages={5}
        onChange={onChange}
        size="lg"
        data-testid="pagination"
      />,
    );
    expect(hasModuleClass(screen.getByTestId("pagination"), "lg")).toBe(true);
  });

  it("applies variant classes correctly", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Pagination
        page={1}
        totalPages={5}
        onChange={onChange}
        variant="default"
        data-testid="pagination"
      />,
    );
    expect(hasModuleClass(screen.getByTestId("pagination"), "default")).toBe(
      true,
    );

    rerender(
      <Pagination
        page={1}
        totalPages={5}
        onChange={onChange}
        variant="outlined"
        data-testid="pagination"
      />,
    );
    expect(hasModuleClass(screen.getByTestId("pagination"), "outlined")).toBe(
      true,
    );

    rerender(
      <Pagination
        page={1}
        totalPages={5}
        onChange={onChange}
        variant="simple"
        data-testid="pagination"
      />,
    );
    expect(hasModuleClass(screen.getByTestId("pagination"), "simple")).toBe(
      true,
    );
  });

  it("disables all buttons when disabled", () => {
    const onChange = vi.fn();
    render(<Pagination page={3} totalPages={5} onChange={onChange} disabled />);

    const buttons = screen.getAllByRole("button");
    buttons.forEach((button) => {
      expect(button).toBeDisabled();
    });
  });

  it("does not call onChange when disabled", () => {
    const onChange = vi.fn();
    render(<Pagination page={3} totalPages={5} onChange={onChange} disabled />);

    fireEvent.click(screen.getByLabelText("Go to page 4"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("shows ellipsis for large page counts", () => {
    const onChange = vi.fn();
    render(<Pagination page={50} totalPages={100} onChange={onChange} />);

    const ellipses = screen.getAllByText("…");
    expect(ellipses.length).toBeGreaterThan(0);
  });
});

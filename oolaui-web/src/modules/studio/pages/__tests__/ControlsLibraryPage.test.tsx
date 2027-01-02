import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ControlsLibraryPage from "../ControlsLibraryPage";
import { CONTROL_CATALOG } from "../pages/control-catalog";

describe("ControlsLibraryPage", () => {
  it("renders the interactive playground and shared catalogue", () => {
    render(<ControlsLibraryPage />);
    expect(screen.getByRole("heading", { name: "Controls Library" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Interactive playground" })).toBeInTheDocument();
    expect(screen.getByText("Container")).toBeInTheDocument();
    expect(screen.getByText("Text field")).toBeInTheDocument();
    expect(CONTROL_CATALOG.length).toBeGreaterThan(25);
  });

  it("filters components by search and category", () => {
    render(<ControlsLibraryPage />);
    fireEvent.change(screen.getByRole("textbox", { name: "Find a component" }), { target: { value: "checkbox" } });
    expect(screen.getByRole("heading", { name: "Checkbox" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Container" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Inputs" }));
    expect(screen.getByRole("heading", { name: "Checkbox" })).toBeInTheDocument();
  });
});

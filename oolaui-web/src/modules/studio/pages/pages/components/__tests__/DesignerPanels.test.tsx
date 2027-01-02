import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DesignerToolbox } from "../DesignerToolbox";
import { DesignerProjectExplorer } from "../DesignerProjectExplorer";

describe("DesignerToolbox", () => {
  it("filters through the supplied search state and adds a selected tool", () => {
    const onAdd = vi.fn();
    const onSearchChange = vi.fn();
    render(
      <DesignerToolbox
        tools={[{ type: "heading", label: "Heading", icon: "T", group: "Basic", hint: "Heading text" }]}
        totalCount={1}
        groups={["Basic"]}
        activeGroup="Basic"
        search=""
        onSearchChange={onSearchChange}
        onGroupChange={vi.fn()}
        onAdd={onAdd}
        onHide={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Search controls" }), {
      target: { value: "head" },
    });
    expect(onSearchChange).toHaveBeenCalledWith("head");
    fireEvent.click(screen.getByRole("button", { name: /Heading/ }));
    expect(onAdd).toHaveBeenCalledWith("heading");
  });
});

describe("DesignerProjectExplorer", () => {
  it("shows page and component hierarchy and selects a component", () => {
    const onSelect = vi.fn();
    render(
      <DesignerProjectExplorer
        pageName="Dashboard"
        controls={[{ id: 7, type: "heading", name: "Page heading" }]}
        selectedId={7}
        onPageNameChange={vi.fn()}
        onSelect={onSelect}
        getToolIcon={() => "T"}
      />,
    );

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Page heading/ }));
    expect(onSelect).toHaveBeenCalledWith(7);
  });
});

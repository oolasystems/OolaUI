import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TemplateLayoutPreview from "../TemplateLayoutPreview";

describe("TemplateLayoutPreview", () => {
  it("renders all five shell regions with stable semantic preview classes", () => {
    const { container } = render(
      <TemplateLayoutPreview
        regions={["header", "left_sidebar", "content", "right_sidebar", "footer"]}
        label="Full application shell"
      />,
    );

    expect(screen.getByRole("img", { name: "Full application shell" })).toBeInTheDocument();
    expect(container.querySelector(".oola-shell-preview__header")).toBeInTheDocument();
    expect(container.querySelector(".oola-shell-preview__sidebar--left")).toBeInTheDocument();
    expect(container.querySelector(".oola-shell-preview__content")).toBeInTheDocument();
    expect(container.querySelector(".oola-shell-preview__sidebar--right")).toBeInTheDocument();
    expect(container.querySelector(".oola-shell-preview__footer")).toBeInTheDocument();
  });

  it("updates its region diagram when the selected layout changes", () => {
    const { container, rerender } = render(
      <TemplateLayoutPreview regions={["header", "left_sidebar", "content"]} />,
    );

    expect(container.querySelector(".oola-shell-preview__sidebar--right")).not.toBeInTheDocument();

    rerender(
      <TemplateLayoutPreview regions={["header", "content", "right_sidebar", "footer"]} />,
    );

    expect(container.querySelector(".oola-shell-preview__sidebar--left")).not.toBeInTheDocument();
    expect(container.querySelector(".oola-shell-preview__sidebar--right")).toBeInTheDocument();
    expect(container.querySelector(".oola-shell-preview__footer")).toBeInTheDocument();
  });

  it("inherits appearance and accent changes from ThemeProvider", async () => {
    const { ThemeProvider, useTheme } = await import("../../../contexts/ThemeProvider");

    function ThemeControls() {
      const theme = useTheme();

      return (
        <>
          <button type="button" onClick={() => theme.setTheme("dark")}>Dark</button>
          <button type="button" onClick={() => theme.setTheme("light")}>Light</button>
          <button type="button" onClick={() => theme.setAccentPalette("violet")}>Violet</button>
          <TemplateLayoutPreview
            regions={["header", "left_sidebar", "content", "right_sidebar", "footer"]}
          />
        </>
      );
    }

    render(
      <ThemeProvider>
        <ThemeControls />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Dark" }));
    expect(document.documentElement.dataset.theme).toBe("dark");

    fireEvent.click(screen.getByRole("button", { name: "Violet" }));
    expect(document.documentElement.dataset.accent).toBe("violet");
    expect(document.documentElement.style.getPropertyValue("--primary")).toBe("#9870F5");

    fireEvent.click(screen.getByRole("button", { name: "Light" }));
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});

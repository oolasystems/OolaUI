import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OolaPasswordInput } from "../oola-password-input";

describe("OolaPasswordInput", () => {
  it("starts concealed and reveals the value when requested", () => {
    render(<OolaPasswordInput label="Password" value="secret123" onChange={() => undefined} />);
    const input = screen.getByLabelText("Password") as HTMLInputElement;
    expect(input.type).toBe("password");

    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input.type).toBe("text");
    expect(screen.getByRole("button", { name: "Hide password" })).toHaveAttribute("aria-pressed", "true");
  });

  it("associates validation errors with the input", () => {
    render(<OolaPasswordInput id="password" label="Password" value="" onChange={() => undefined} error="Password is required" />);
    expect(screen.getByLabelText("Password")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Password is required")).toHaveAttribute("role", "alert");
  });

  it("disables the visibility control when the input is disabled", () => {
    render(<OolaPasswordInput label="Password" value="" onChange={() => undefined} disabled />);
    expect(screen.getByRole("button", { name: "Show password" })).toBeDisabled();
  });
});

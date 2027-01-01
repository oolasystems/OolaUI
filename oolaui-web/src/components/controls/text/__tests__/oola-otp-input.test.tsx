import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { OolaOtpInput } from "../oola-otp-input";

describe("OolaOtpInput", () => {
  it("renders the requested number of accessible digits", () => {
    render(<OolaOtpInput value="" onChange={() => undefined} length={4} />);
    expect(screen.getAllByRole("textbox")).toHaveLength(4);
  });

  it("updates the code with numeric input", () => {
    const onChange = vi.fn();
    render(<OolaOtpInput value="" onChange={onChange} length={4} />);
    fireEvent.change(screen.getAllByRole("textbox")[0], { target: { value: "7" } });
    expect(onChange).toHaveBeenCalledWith("7");
  });

  it("pastes a numeric verification code", () => {
    const onChange = vi.fn();
    render(<OolaOtpInput value="" onChange={onChange} length={6} />);
    fireEvent.paste(screen.getByRole("group", { name: "Verification code" }), {
      clipboardData: { getData: () => "12-34 56" },
    });
    expect(onChange).toHaveBeenCalledWith("123456");
  });
});

import { describe, expect, it } from "vitest";
import { generateReactPageCode } from "../code-generator";

const base = {
  id: 1, type: "heading", name: "Page heading", text: "Welcome",
  width: 100, height: 48, background: "#ffffff", color: "#14213b",
  fontSize: 26, radius: 5, visible: true, display: "block" as const,
  direction: "column" as const, gap: 12, padding: 10, align: "stretch" as const,
  justify: "start" as const,
};

describe("generateReactPageCode", () => {
  it("generates a valid React component with semantic JSX", () => {
    const code = generateReactPageCode("Student Portal", [base]);
    expect(code).toContain("export default function StudentPortal()");
    expect(code).toContain("<h2");
    expect(code).toContain('{"Welcome"}');
  });

  it("omits hidden controls and provides an empty-state comment", () => {
    expect(generateReactPageCode("Page", [{ ...base, visible: false }])).toContain("Add components");
  });

  it("escapes page names into safe component identifiers", () => {
    expect(generateReactPageCode("123 My Page", [])).toContain("function Page123MyPage()");
  });
});

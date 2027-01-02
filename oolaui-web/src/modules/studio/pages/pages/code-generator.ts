export interface ReactCodeControl {
  id: number;
  type: string;
  name: string;
  text: string;
  body?: string;
  width: number;
  height: number;
  background: string;
  color: string;
  fontSize: number;
  radius: number;
  visible: boolean;
  display: "block" | "flex" | "grid";
  direction: "row" | "column";
  gap: number;
  padding: number;
  align: "start" | "center" | "end" | "stretch";
  justify: "start" | "center" | "end" | "between";
}

const literal = (value: string): string => `{${JSON.stringify(value)}}`;

function renderControl(control: ReactCodeControl): string {
  if (!control.visible) return "";
  const style = `style={{ width: "${control.width}%", minHeight: ${control.height}, background: "${control.background}", color: "${control.color}", fontSize: ${control.fontSize}, borderRadius: ${control.radius}, display: "${control.display}", flexDirection: "${control.direction}", gap: ${control.gap}, padding: ${control.padding}, alignItems: "${control.align}", justifyContent: "${control.justify === "between" ? "space-between" : control.justify}" }}`;
  const text = literal(control.text);
  switch (control.type) {
    case "heading": return `<h2 ${style}>${text}</h2>`;
    case "text": return `<p ${style}>${text}</p>`;
    case "button": return `<button type="button" ${style}>${text}</button>`;
    case "card": return `<article ${style}><h3>${text}</h3><p>${literal(control.body ?? "")}</p></article>`;
    case "image": return `<div role="img" aria-label=${JSON.stringify(control.text)} ${style}>Image placeholder</div>`;
    case "divider": return `<hr ${style} />`;
    case "input": return `<label ${style}>${text}<input type="text" /></label>`;
    case "textarea": return `<label ${style}>${text}<textarea /></label>`;
    case "select": return `<label ${style}>${text}<select><option>Choose an option</option></select></label>`;
    case "checkbox": return `<label ${style}><input type="checkbox" /> ${text}</label>`;
    case "radio": return `<label ${style}><input type="radio" name="option" /> ${text}</label>`;
    case "switch": return `<label ${style}><input type="checkbox" role="switch" /> ${text}</label>`;
    case "list": return `<ul ${style}><li>${text}</li></ul>`;
    case "badge": return `<span ${style}>${text}</span>`;
    case "alert": return `<aside role="status" ${style}>${text}</aside>`;
    case "progress": return `<progress ${style} value={65} max={100} />`;
    case "spacer": return `<div aria-hidden="true" ${style} />`;
    case "table": return `<table ${style}><thead><tr><th>Name</th><th>Status</th></tr></thead><tbody><tr><td>Example</td><td>Active</td></tr></tbody></table>`;
    case "navbar": return `<nav ${style}><a href="#">Home</a><a href="#">About</a></nav>`;
    case "tabs": return `<div role="tablist" ${style}><button role="tab" aria-selected="true">${text}</button></div>`;
    case "avatar": return `<div role="img" aria-label=${JSON.stringify(control.text)} ${style}>${text}</div>`;
    case "video": return `<div role="img" aria-label="Video placeholder" ${style}>Video placeholder</div>`;
    case "chart": return `<div role="img" aria-label="Chart placeholder" ${style}>Chart placeholder</div>`;
    case "stat": return `<section ${style}><strong>${text}</strong></section>`;
    case "hero": return `<section ${style}><h1>${text}</h1><p>Supporting description</p></section>`;
    default: return `<section ${style}>${text}</section>`;
  }
}

export function generateReactPageCode(
  pageName: string,
  controls: ReactCodeControl[],
): string {
  const componentName = pageName.trim().split(/[^a-zA-Z0-9_$]+/).filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("") || "Page";
  const safeName = /^[A-Za-z_$]/.test(componentName) ? componentName : `Page${componentName}`;
  const markup = controls.map(renderControl).filter(Boolean).map((line) => `      ${line}`).join("\n");
  return `export default function ${safeName}() {\n  return (\n    <main>\n${markup || "      {/* Add components from the toolbox to begin. */}"}\n    </main>\n  );\n}\n`;
}

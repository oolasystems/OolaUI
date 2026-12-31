import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type ReactNode,
} from "react";
import { Link, useParams } from "react-router-dom";
import { Brand } from "../../../../components/Brand";
import { StudioIcon } from "../../../../components/StudioIcon";
import { StudioUserTools } from "../../../../components/StudioUserTools";
import { useAuth } from "../../../identity/contexts/useAuth";
import { ROUTE_PATHS } from "../../../../app/route-paths";
import { projectService } from "../../../../shared/services/project-service";
import type {
  Project,
  ProjectTemplateRegions,
} from "../../../../shared/types/project";

type ControlType =
  | "heading"
  | "text"
  | "button"
  | "card"
  | "image"
  | "divider"
  | "container"
  | "row"
  | "column"
  | "input"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "switch"
  | "table"
  | "list"
  | "badge"
  | "avatar"
  | "alert"
  | "progress"
  | "spacer"
  | "navbar"
  | "tabs"
  | "grid"
  | "stack"
  | "section"
  | "hero"
  | "stat"
  | "chart"
  | "video";

type DesignControl = {
  id: number;
  type: ControlType;
  name: string;
  text: string;
  body?: string;
  x: number;
  y: number;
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
  responsive?: Partial<
    Record<
      "desktop" | "tablet" | "mobile",
      Partial<
        Pick<
          DesignControl,
          "width" | "height" | "fontSize" | "padding" | "gap" | "visible"
        >
      >
    >
  >;
};

type ToolDefinition = {
  type: ControlType;
  label: string;
  icon: string;
  group: string;
  hint: string;
};

const toolbox: ToolDefinition[] = [
  {
    type: "container",
    label: "Container",
    icon: "▣",
    group: "Layout",
    hint: "Content container",
  },
  {
    type: "row",
    label: "Row",
    icon: "▤",
    group: "Layout",
    hint: "Horizontal layout",
  },
  {
    type: "column",
    label: "Column",
    icon: "▥",
    group: "Layout",
    hint: "Vertical layout",
  },
  {
    type: "spacer",
    label: "Spacer",
    icon: "↕",
    group: "Layout",
    hint: "Flexible spacing",
  },
  {
    type: "grid",
    label: "Grid",
    icon: "▦",
    group: "Layout",
    hint: "Responsive grid layout",
  },
  {
    type: "stack",
    label: "Stack",
    icon: "▤",
    group: "Layout",
    hint: "Layered vertical layout",
  },
  {
    type: "section",
    label: "Section",
    icon: "▱",
    group: "Layout",
    hint: "Full-width page section",
  },
  {
    type: "heading",
    label: "Heading",
    icon: "Tᴛ",
    group: "Basic",
    hint: "Heading text",
  },
  {
    type: "text",
    label: "Text",
    icon: "T",
    group: "Basic",
    hint: "Text paragraph",
  },
  {
    type: "button",
    label: "Button",
    icon: "▭",
    group: "Basic",
    hint: "Action button",
  },
  {
    type: "card",
    label: "Card",
    icon: "▱",
    group: "Basic",
    hint: "Content card",
  },
  {
    type: "image",
    label: "Image",
    icon: "▧",
    group: "Basic",
    hint: "Image placeholder",
  },
  {
    type: "divider",
    label: "Divider",
    icon: "―",
    group: "Basic",
    hint: "Horizontal separator",
  },
  {
    type: "hero",
    label: "Hero section",
    icon: "✦",
    group: "Basic",
    hint: "Headline and call to action",
  },
  {
    type: "input",
    label: "Text field",
    icon: "▤",
    group: "Inputs",
    hint: "Single-line input",
  },
  {
    type: "textarea",
    label: "Text area",
    icon: "▥",
    group: "Inputs",
    hint: "Multi-line input",
  },
  {
    type: "select",
    label: "Dropdown",
    icon: "▾",
    group: "Inputs",
    hint: "Selection field",
  },
  {
    type: "checkbox",
    label: "Checkbox",
    icon: "☑",
    group: "Inputs",
    hint: "Boolean option",
  },
  {
    type: "radio",
    label: "Radio",
    icon: "◉",
    group: "Inputs",
    hint: "Single choice",
  },
  {
    type: "switch",
    label: "Switch",
    icon: "◉",
    group: "Inputs",
    hint: "Toggle option",
  },
  {
    type: "table",
    label: "Table",
    icon: "▦",
    group: "Data",
    hint: "Tabular data",
  },
  {
    type: "list",
    label: "List",
    icon: "☷",
    group: "Data",
    hint: "Repeating list",
  },
  {
    type: "stat",
    label: "Statistic",
    icon: "↗",
    group: "Data",
    hint: "KPI or metric card",
  },
  {
    type: "chart",
    label: "Chart",
    icon: "▥",
    group: "Data",
    hint: "Chart placeholder",
  },
  {
    type: "navbar",
    label: "Navigation",
    icon: "☰",
    group: "Navigation",
    hint: "Navigation bar",
  },
  {
    type: "tabs",
    label: "Tabs",
    icon: "▤",
    group: "Navigation",
    hint: "Tabbed navigation",
  },
  {
    type: "video",
    label: "Video",
    icon: "▶",
    group: "Media",
    hint: "Video embed placeholder",
  },
  {
    type: "badge",
    label: "Badge",
    icon: "⬟",
    group: "Data",
    hint: "Status label",
  },
  {
    type: "avatar",
    label: "Avatar",
    icon: "◉",
    group: "Data",
    hint: "User image placeholder",
  },
  {
    type: "alert",
    label: "Alert",
    icon: "ⓘ",
    group: "Feedback",
    hint: "Message or notice",
  },
  {
    type: "progress",
    label: "Progress",
    icon: "▰",
    group: "Feedback",
    hint: "Progress indicator",
  },
];

const groups = [
  "Layout",
  "Basic",
  "Inputs",
  "Navigation",
  "Data",
  "Media",
  "Feedback",
  "Advanced",
  "Custom",
];
const initialControl = (id: number, type: ControlType): DesignControl => {
  const item = toolbox.find((tool) => tool.type === type);
  const labels: Record<ControlType, string> = {
    heading: "Your heading",
    text: "Add your content here.",
    button: "Button label",
    card: "Card title",
    image: "Image placeholder",
    divider: "",
    container: "Container",
    row: "Row",
    column: "Column",
    input: "Enter text",
    textarea: "Enter description",
    select: "Choose an option",
    checkbox: "Checkbox label",
    radio: "Radio option",
    switch: "Enable option",
    table: "Data table",
    list: "List item",
    badge: "Status",
    avatar: "User",
    alert: "Important information",
    progress: "Progress",
    spacer: "",
    navbar: "Navigation",
    tabs: "Tab 1",
    grid: "Grid",
    stack: "Stack",
    section: "Section",
    hero: "Welcome to your page",
    stat: "125",
    chart: "Chart placeholder",
    video: "Video placeholder",
  };
  const layout = [
    "container",
    "row",
    "column",
    "grid",
    "stack",
    "section",
  ].includes(type);
  return {
    id,
    type,
    name: `${item?.label ?? type} ${id}`,
    text: labels[type],
    body: type === "card" ? "Add a short description." : undefined,
    x: 0,
    y: 0,
    width: layout ? 100 : type === "divider" ? 100 : 60,
    height:
      type === "heading"
        ? 48
        : type === "divider"
          ? 12
          : type === "button"
            ? 42
            : 64,
    background: layout ? "#f8fafc" : type === "button" ? "#20bfae" : "#ffffff",
    color: "#14213b",
    fontSize: type === "heading" ? 26 : 14,
    radius:
      type === "card" ||
      type === "container" ||
      type === "hero" ||
      type === "stat"
        ? 8
        : 5,
    visible: true,
    display: ["row", "grid"].includes(type)
      ? "grid"
      : ["column", "stack"].includes(type)
        ? "flex"
        : "block",
    direction: type === "row" ? "row" : "column",
    gap: 12,
    padding: layout ? 16 : 10,
    align: "stretch",
    justify: "start",
  };
};

const IconButton = ({
  label,
  onClick,
  disabled = false,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) => (
  <button
    className="ide-icon-button"
    type="button"
    title={label}
    aria-label={label}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

export default function PageDesignerPage() {
  const { projectId } = useParams();
  const { user } = useAuth();
  const [clipboardControl, setClipboardControl] = useState<DesignControl | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [projectLoading, setProjectLoading] = useState(Boolean(projectId));
  const [projectError, setProjectError] = useState("");
  const nextId = useRef(0);
  const [pageName, setPageName] = useState("Untitled page");
  const [controls, setControls] = useState<DesignControl[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeGroup, setActiveGroup] = useState("Layout");
  const [search, setSearch] = useState("");
  const [rightTab, setRightTab] = useState<"explorer" | "properties">(
    "properties",
  );
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">(
    "desktop",
  );
  const [zoom, setZoom] = useState(90);
  const [showGrid, setShowGrid] = useState(false);
  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(true);
  const [saved, setSaved] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [workspaceMode, setWorkspaceMode] = useState<"design" | "code">(
    "design",
  );
  const [history, setHistory] = useState<DesignControl[][]>([]);
  const [future, setFuture] = useState<DesignControl[][]>([]);
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const normalizedRoles = (user?.roles ?? []).map((role) => role.toLowerCase().replace(/[_\s]+/g, "-"));
  const canManageShellLibrary = normalizedRoles.some((role) =>
    role === "admin" ||
    (role.includes("admin") &&
      (role.includes("platform") || role.includes("super") || role.includes("oolaui"))),
  ) || (user?.permissions ?? []).includes("studio.shells.manage");

  useEffect(() => {
    if (!projectId) return;
    let cancelled = false;
    async function loadProject() {
      try {
        const result = await projectService.get(Number(projectId));
        if (!cancelled) setProject(result.data);
      } catch (error) {
        if (!cancelled)
          setProjectError(
            error instanceof Error
              ? error.message
              : "Unable to load project settings.",
          );
      } finally {
        if (!cancelled) setProjectLoading(false);
      }
    }
    void loadProject();
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  const shellRegions = (project?.shell_layout?.regions ?? [
    "header",
    "left_sidebar",
    "content",
    "footer",
  ]) as ProjectTemplateRegions[];
  const hasRegion = (region: ProjectTemplateRegions) =>
    shellRegions.includes(region);
  const selected =
    controls.find((control) => control.id === selectedId) ?? null;
  const filteredTools = useMemo(
    () =>
      toolbox.filter(
        (tool) =>
          (!search ||
            `${tool.label} ${tool.group} ${tool.hint}`
              .toLowerCase()
              .includes(search.toLowerCase())) &&
          (search || tool.group === activeGroup),
      ),
    [activeGroup, search],
  );

  const commit = (next: DesignControl[]) => {
    setHistory((items) => [...items.slice(-49), controls]);
    setFuture([]);
    setControls(next);
    setSaved(false);
  };
  const addControl = (type: ControlType) => {
    const item = initialControl(++nextId.current, type);
    commit([...controls, item]);
    setSelectedId(item.id);
    setRightTab("properties");
  };
  const updateSelected = (patch: Partial<DesignControl>) => {
    if (selectedId === null) return;
    commit(
      controls.map((control) =>
        control.id === selectedId ? { ...control, ...patch } : control,
      ),
    );
  };
  const updateResponsive = (
    breakpoint: "desktop" | "tablet" | "mobile",
    patch: Partial<
      Pick<
        DesignControl,
        "width" | "height" | "fontSize" | "padding" | "gap" | "visible"
      >
    >,
  ) => {
    if (!selected) return;
    updateSelected({
      responsive: {
        ...selected.responsive,
        [breakpoint]: { ...selected.responsive?.[breakpoint], ...patch },
      },
    });
  };
  const responsiveValue = <
    K extends "width" | "height" | "fontSize" | "padding" | "gap",
  >(
    key: K,
  ) => selected?.responsive?.[viewport]?.[key] ?? selected?.[key] ?? 0;
  const removeSelected = () => {
    if (selectedId === null) return;
    commit(controls.filter((control) => control.id !== selectedId));
    setSelectedId(null);
  };
  const moveSelected = (direction: -1 | 1) => {
    if (selectedId === null) return;
    const index = controls.findIndex((control) => control.id === selectedId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= controls.length) return;
    const next = [...controls];
    [next[index], next[target]] = [next[target], next[index]];
    commit(next);
  };
  const undo = () => {
    if (!history.length) return;
    setFuture((items) => [controls, ...items]);
    setControls(history[history.length - 1]);
    setHistory((items) => items.slice(0, -1));
    setSaved(false);
  };
  const redo = () => {
    if (!future.length) return;
    setHistory((items) => [...items, controls]);
    setControls(future[0]);
    setFuture((items) => items.slice(1));
    setSaved(false);
  };
  const saveDraft = () => {
    const draft = {
      version: 1,
      pageName,
      controls,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(
      "oolaui-page-designer-draft",
      JSON.stringify(draft),
    );
    setSaved(true);
  };
  const duplicateSelected = () => {
    if (!selected) return;
    const copy = {
      ...selected,
      id: ++nextId.current,
      name: `${selected.name} copy`,
      x: selected.x + 12,
      y: selected.y + 12,
    };
    commit([...controls, copy]);
    setSelectedId(copy.id);
  };
  const copySelected = () => { if (selected) setClipboardControl({ ...selected }); };
  const cutSelected = () => {
    if (!selected) return;
    setClipboardControl({ ...selected });
    removeSelected();
  };
  const pasteControl = () => {
    if (!clipboardControl) return;
    const pasted = { ...clipboardControl, id: ++nextId.current, name: `${clipboardControl.name} copy`, x: clipboardControl.x + 16, y: clipboardControl.y + 16 };
    commit([...controls, pasted]);
    setSelectedId(pasted.id);
    setRightTab("properties");
  };
  const openDraft = () => {
    const raw = window.localStorage.getItem("oolaui-page-designer-draft");
    if (!raw) return;
    try {
      const draft = JSON.parse(raw) as { pageName?: string; controls?: DesignControl[] };
      if (Array.isArray(draft.controls)) {
        setPageName(draft.pageName || "Untitled page");
        setControls(draft.controls);
        setSelectedId(null);
        setHistory([]); setFuture([]); setSaved(true);
        nextId.current = Math.max(0, ...draft.controls.map((item) => item.id));
      }
    } catch { /* Ignore an invalid local draft and preserve the current design. */ }
  };
  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const draggedId = Number(
      event.dataTransfer.getData("application/oola-control-id"),
    );
    if (draggedId && controls.some((control) => control.id === draggedId)) {
      const dragged = controls.find((control) => control.id === draggedId);
      if (dragged)
        commit([
          ...controls.filter((control) => control.id !== draggedId),
          dragged,
        ]);
      setSelectedId(draggedId);
    } else {
      const type = event.dataTransfer.getData(
        "application/oola-control",
      ) as ControlType;
      if (type && toolbox.some((tool) => tool.type === type)) addControl(type);
    }
    setDraggingId(null);
  };
  const selectedTool = selected
    ? toolbox.find((tool) => tool.type === selected.type)
    : undefined;
  const generatedMarkup = controls
    .map(
      (control) =>
        `  <${control.type} name="${control.name}" text="${control.text.replaceAll('"', '\\"')}" />`,
    )
    .join("\n");

  if (projectLoading)
    return (
      <section className="panel project-empty">
        Loading project workspace…
      </section>
    );
  if (projectId && !project)
    return (
      <section className="panel project-empty">
        <h2>Project unavailable</h2>
        <p>{projectError || "The requested project could not be found."}</p>
        <Link className="btn" to={ROUTE_PATHS.studio.projects}>
          Back to projects
        </Link>
      </section>
    );

  return (
    <div
      className={`page-designer-ide ${previewMode ? "ide-preview-mode" : ""}`}
    >
      <header className="ide-toolbar">
        <Brand studio className="ide-brand" />
        <div className="ide-menu">
          {[
            "File",
            "Edit",
            "View",
            "Insert",
            "Arrange",
            "Format",
            "Tools",
            "Application Shell",
            "AI",
          ].map((menu) => (
            menu === "Application Shell" ? (
              <Link
                className="ide-menu-link"
                key={menu}
                to={canManageShellLibrary
                  ? ROUTE_PATHS.studio.shellLibrary
                  : projectId
                    ? ROUTE_PATHS.studio.projectTemplate(projectId)
                    : ROUTE_PATHS.studio.projects}
              >
                {menu}
              </Link>
            ) : (
              <div className="ide-menu-item" key={menu}>
                <button
                  type="button"
                  onClick={() =>
                    menu === "Insert"
                      ? setShowLeft(true)
                      : menu === "View"
                        ? setShowGrid((v) => !v)
                        : undefined
                  }
                >
                  {menu}
                </button>
              </div>
            )
          ))}
        </div>
        <div className="ide-actions">
          <StudioUserTools />
          <IconButton label="Undo" onClick={undo} disabled={!history.length}>↶</IconButton>
          <IconButton label="Redo" onClick={redo} disabled={!future.length}>↷</IconButton>
          <span className={`ide-save-state ${saved ? "is-saved" : ""}`}>{saved ? "Saved locally" : "Unsaved changes"}</span>
          <button className="ide-preview-button" type="button" onClick={() => setPreviewMode((value) => !value)}>{previewMode ? "Exit preview" : "Preview"}</button>
          <button className="ide-save-button" type="button" onClick={saveDraft}>Save draft</button>
        </div>
      </header>

      <div className="ide-commandbar" aria-label="Designer toolbar">
        <div className="ide-command-group">
          <button type="button" title="New page" aria-label="New page" onClick={() => { setPageName("Untitled page"); commit([]); setSelectedId(null); }}>＋</button>
          <button type="button" title="Open saved draft" aria-label="Open saved draft" onClick={openDraft}>▱</button>
          <button type="button" title="Save draft" aria-label="Save draft" onClick={saveDraft}>▣</button>
        </div>
        <span className="ide-commandbar-separator" />
        <div className="ide-command-group">
          <button type="button" title="Undo" aria-label="Undo" onClick={undo} disabled={!history.length}>↶</button>
          <button type="button" title="Redo" aria-label="Redo" onClick={redo} disabled={!future.length}>↷</button>
          <button type="button" title="Cut" aria-label="Cut" onClick={cutSelected} disabled={!selected}>✂</button>
          <button type="button" title="Copy" aria-label="Copy" onClick={copySelected} disabled={!selected}>▢</button>
          <button type="button" title="Paste" aria-label="Paste" onClick={pasteControl} disabled={!clipboardControl}>▣</button>
          <button type="button" title="Duplicate" aria-label="Duplicate" onClick={duplicateSelected} disabled={!selected}>▤</button>
          <button type="button" title="Delete" aria-label="Delete" onClick={removeSelected} disabled={!selected}>⌫</button>
        </div>
        <span className="ide-commandbar-separator" />
        <div className="ide-command-group">
          <button type="button" title="Move backward" aria-label="Move backward" onClick={() => moveSelected(-1)} disabled={!selected || controls[0]?.id === selectedId}>⇧</button>
          <button type="button" title="Move forward" aria-label="Move forward" onClick={() => moveSelected(1)} disabled={!selected || controls[controls.length - 1]?.id === selectedId}>⇩</button>
          <button type="button" title="Align left" aria-label="Align left" onClick={() => updateSelected({ x: 0 })} disabled={!selected}>◧</button>
          <button type="button" title="Align center" aria-label="Align center" onClick={() => updateSelected({ x: 50 })} disabled={!selected}>▥</button>
          <button type="button" title="Align right" aria-label="Align right" onClick={() => updateSelected({ x: 100 })} disabled={!selected}>◨</button>
        </div>
        <span className="ide-commandbar-separator" />
        <div className="ide-command-spacer" />
        <div className="ide-command-group ide-command-modes" role="group" aria-label="Workspace mode">
          <button type="button" title="Designer" aria-label="Designer" className={workspaceMode === "design" && !previewMode ? "active" : ""} onClick={() => { setWorkspaceMode("design"); setPreviewMode(false); }}><span className="ide-mode-icon">✎</span><span className="ide-mode-label">Design</span></button>
          <button type="button" title="Code" aria-label="Code" className={workspaceMode === "code" ? "active" : ""} onClick={() => { setWorkspaceMode("code"); setPreviewMode(false); }}><span className="ide-mode-icon">&lt;/&gt;</span><span className="ide-mode-label">Code</span></button>
          <button type="button" title="Preview" aria-label="Preview" className={previewMode ? "active" : ""} onClick={() => { setWorkspaceMode("design"); setPreviewMode(true); }}><span className="ide-mode-icon">▷</span><span className="ide-mode-label">Preview</span></button>
        </div>
      </div>
      <div className="ide-subtoolbar">
        <div className="ide-page-title">
          <span>Page</span>
          <input
            aria-label="Page name"
            value={pageName}
            onChange={(event) => {
              setPageName(event.target.value);
              setSaved(false);
            }}
          />
          {project && (
            <small className="ide-project-context">
              Project: {project.name}
            </small>
          )}
        </div>
        <div className="ide-viewport-tools">
          <span className="ide-toolbar-caption">Viewport</span>
          {(["desktop", "tablet", "mobile"] as const).map((size) => (
            <button
              key={size}
              type="button"
              className={viewport === size ? "active" : ""}
              onClick={() => setViewport(size)}
              aria-pressed={viewport === size}
            >
              {size === "desktop" ? "▰" : size === "tablet" ? "▯" : "▯"}{" "}
              <span>{size}</span>
            </button>
          ))}
          <span className="ide-zoom">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((v) => Math.max(40, v - 10))}
            >
              −
            </button>
            {zoom}%
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((v) => Math.min(150, v + 10))}
            >
              ＋
            </button>
          </span>
          <button
            type="button"
            className={showGrid ? "active" : ""}
            onClick={() => setShowGrid((v) => !v)}
          >
            ▦ Grid
          </button>
        </div>
      </div>

      {workspaceMode === "code" ? (
        <section className="ide-code-workspace">
          <header>
            <div>
              <b>{pageName || "Untitled page"}.tsx</b>
              <small>Generated component structure · read-only preview</small>
            </div>
            <button
              type="button"
              className="btn"
              onClick={() => setWorkspaceMode("design")}
            >
              Back to Designer
            </button>
          </header>
          <pre>{`export default function ${pageName.replace(/[^a-zA-Z0-9]/g, "") || "Page"}() {\n  return (\n    <main>\n${generatedMarkup || "      {/* Add components from the toolbox to begin. */}"}\n    </main>\n  );\n}`}</pre>
        </section>
      ) : (
        <main
          className={`ide-workspace ${!showLeft ? "left-collapsed" : ""} ${!showRight ? "right-collapsed" : ""}`}
        >
          {showLeft && (
            <aside className="ide-panel ide-toolbox-panel">
              <div className="ide-panel-heading">
                <div>
                  <b>Toolbox</b>
                  <small>Drag or click to add</small>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLeft(false)}
                  aria-label="Hide toolbox"
                >
                  ‹
                </button>
              </div>
              <label className="ide-search">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search controls..."
                  aria-label="Search controls"
                />
              </label>
              {!search && (
                <div className="ide-tool-categories">
                  {groups.map((group) => (
                    <button
                      key={group}
                      type="button"
                      className={activeGroup === group ? "active" : ""}
                      onClick={() => setActiveGroup(group)}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              )}
              <div className="ide-tool-grid">
                {filteredTools.length ? (
                  filteredTools.map((tool) => (
                    <button
                      key={tool.type}
                      type="button"
                      className="ide-tool"
                      draggable
                      onDragStart={(event) => {
                        event.dataTransfer.setData(
                          "application/oola-control",
                          tool.type,
                        );
                        event.dataTransfer.effectAllowed = "copy";
                      }}
                      onClick={() => addControl(tool.type)}
                      title={tool.hint}
                    >
                      <span>{tool.icon}</span>
                      <small>{tool.label}</small>
                    </button>
                  ))
                ) : (
                  <p className="ide-muted">
                    No matching controls. Custom controls can be registered in
                    the component registry.
                  </p>
                )}
              </div>
              <div className="ide-panel-foot">
                <span>✦</span> Visual component library{" "}
                <small>{toolbox.length} components</small>
              </div>
            </aside>
          )}

          <section className="ide-canvas-workspace">
            <div className="ide-canvas-caption">
              <span>DESIGN CANVAS</span>
              <span>
                {viewport === "desktop"
                  ? "1440 px"
                  : viewport === "tablet"
                    ? "768 px"
                    : "375 px"}{" "}
                · {zoom}%
              </span>
            </div>
            <div className={`ide-canvas-stage ${showGrid ? "with-grid" : ""}`}>
              <div
                className={`ide-artboard ${viewport}`}
                style={{ transform: `scale(${zoom / 100})` }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={onDrop}
              >
                {hasRegion("header") && (
                  <div className="ide-artboard-region shell-header-region">
                    Header
                  </div>
                )}
                <div className="ide-artboard-shell-body">
                  {hasRegion("left_sidebar") && (
                    <aside
                      className={`ide-artboard-sidebar ${project?.shell_layout?.sidebar_mode ?? "expanded"}`}
                    >
                      Left Sidebar
                    </aside>
                  )}
                  <div
                    className="ide-artboard-content"
                    style={{
                      padding: `${project?.shell_layout?.content_padding ?? 24}px`,
                      maxWidth:
                        project?.shell_layout?.container_width === "contained"
                          ? "900px"
                          : project?.shell_layout?.container_width === "wide"
                            ? "1200px"
                            : "none",
                    }}
                  >
                    {project?.shell_layout?.show_breadcrumbs !== false && (
                      <div className="ide-shell-breadcrumbs">
                        Home / {pageName}
                      </div>
                    )}
                    {project?.shell_layout?.show_page_title !== false && (
                      <h1 className="ide-shell-page-title">{pageName}</h1>
                    )}
                    {controls.length === 0 ? (
                      <div className="ide-empty-state">
                        <span>＋</span>
                        <b>Your page starts here</b>
                        <small>
                          Your content canvas is empty. Choose a control from
                          the toolbox or drag it onto the canvas.
                        </small>
                      </div>
                    ) : (
                      controls.map((control) => (
                        <div
                          key={control.id}
                          className={`ide-design-control ${selectedId === control.id ? "selected" : ""} ${!control.visible ? "hidden-control" : ""}`}
                          style={{
                            width: `${control.responsive?.[viewport]?.width ?? control.width}%`,
                            transform: `translate(${control.x}px, ${control.y}px)`,
                            minHeight: `${control.responsive?.[viewport]?.height ?? control.height}px`,
                            background: control.background,
                            color: control.color,
                            borderRadius: `${control.radius}px`,
                            fontSize: `${control.responsive?.[viewport]?.fontSize ?? control.fontSize}px`,
                            display: control.display,
                            flexDirection: control.direction,
                            gap: `${control.responsive?.[viewport]?.gap ?? control.gap}px`,
                            padding: `${control.responsive?.[viewport]?.padding ?? control.padding}px`,
                            alignItems:
                              control.align === "start"
                                ? "flex-start"
                                : control.align === "end"
                                  ? "flex-end"
                                  : control.align,
                            justifyContent:
                              control.justify === "between"
                                ? "space-between"
                                : control.justify === "start"
                                  ? "flex-start"
                                  : control.justify === "end"
                                    ? "flex-end"
                                    : control.justify,
                          }}
                          onClick={() => {
                            setSelectedId(control.id);
                            setRightTab("properties");
                          }}
                          onDragOver={(event) => event.preventDefault()}
                          onDrop={(event) => {
                            event.stopPropagation();
                            onDrop(event);
                          }}
                          draggable
                          onDragStart={(event) => {
                            setDraggingId(control.id);
                            event.dataTransfer.setData(
                              "application/oola-control-id",
                              String(control.id),
                            );
                            event.dataTransfer.effectAllowed = "move";
                          }}
                          onDragEnd={() => setDraggingId(null)}
                          data-dragging={draggingId === control.id}
                        >
                          <span className="ide-control-type">
                            {control.name}
                          </span>
                          {control.type === "heading" ? (
                            <h2>{control.text}</h2>
                          ) : control.type === "text" ? (
                            <p>{control.text}</p>
                          ) : control.type === "button" ? (
                            <span className="ide-preview-button">
                              {control.text}
                            </span>
                          ) : control.type === "card" ? (
                            <>
                              <b>{control.text}</b>
                              <p>{control.body}</p>
                            </>
                          ) : control.type === "image" ||
                            control.type === "avatar" ? (
                            <div className="ide-image-placeholder">
                              ▧ {control.text}
                            </div>
                          ) : control.type === "divider" ? (
                            <hr />
                          ) : control.type === "input" ? (
                            <div className="ide-form-preview">
                              {control.text}
                            </div>
                          ) : control.type === "textarea" ? (
                            <div className="ide-form-preview tall">
                              {control.text}
                            </div>
                          ) : control.type === "select" ? (
                            <div className="ide-form-preview">
                              {control.text} ⌄
                            </div>
                          ) : control.type === "checkbox" ? (
                            <p>☐ {control.text}</p>
                          ) : control.type === "radio" ? (
                            <p>◯ {control.text}</p>
                          ) : control.type === "switch" ? (
                            <p>◉ {control.text}</p>
                          ) : control.type === "table" ? (
                            <div className="ide-table-preview">
                              Name Status
                              <br />
                              Example Active
                            </div>
                          ) : control.type === "list" ? (
                            <p>☷ {control.text}</p>
                          ) : control.type === "badge" ? (
                            <span className="ide-badge-preview">
                              {control.text}
                            </span>
                          ) : control.type === "alert" ? (
                            <p>ⓘ {control.text}</p>
                          ) : control.type === "progress" ? (
                            <div className="ide-progress-preview">
                              <span />
                            </div>
                          ) : control.type === "spacer" ? (
                            <span>Spacer</span>
                          ) : (
                            <div className="ide-layout-preview">
                              {control.text}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                  {hasRegion("right_sidebar") && (
                    <aside
                      className={`ide-artboard-sidebar ${project?.shell_layout?.sidebar_mode ?? "expanded"}`}
                    >
                      Right Sidebar
                    </aside>
                  )}
                </div>
                {hasRegion("footer") && (
                  <div className="ide-artboard-region shell-footer-region">
                    Footer
                  </div>
                )}
              </div>
            </div>
            <div className="ide-statusbar">
              <span>● Design mode</span>
              <span>{controls.length} controls</span>
              <span>
                {selected ? `Selected: ${selected.name}` : "No selection"}
              </span>
              <span>Draft workspace</span>
            </div>
          </section>

          {showRight && (
            <aside className="ide-panel ide-inspector-panel">
              <div className="ide-panel-heading">
                <div>
                  <b>Workspace</b>
                  <small>Structure and properties</small>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRight(false)}
                  aria-label="Hide inspector"
                >
                  ›
                </button>
              </div>
              <div className="ide-inspector-tabs">
                <button
                  type="button"
                  className={rightTab === "explorer" ? "active" : ""}
                  onClick={() => setRightTab("explorer")}
                >
                  Project Explorer
                </button>
                <button
                  type="button"
                  className={rightTab === "properties" ? "active" : ""}
                  onClick={() => setRightTab("properties")}
                >
                  Properties
                </button>
              </div>
              {rightTab === "explorer" ? (
                <div className="ide-explorer">
                  <div className="ide-tree-title">
                    ▾ PAGES{" "}
                    <button
                      type="button"
                      onClick={() => setPageName("New page")}
                    >
                      ＋
                    </button>
                  </div>
                  <div className="ide-tree-item active">
                    ▣ {pageName || "Untitled page"}
                  </div>
                  <div className="ide-tree-title">
                    ▾ COMPONENTS ({controls.length})
                  </div>
                  {controls.length === 0 ? (
                    <p className="ide-muted">No components yet.</p>
                  ) : (
                    controls.map((control) => (
                      <button
                        type="button"
                        key={control.id}
                        className={`ide-tree-item ${selectedId === control.id ? "active" : ""}`}
                        onClick={() => {
                          setSelectedId(control.id);
                          setRightTab("properties");
                        }}
                      >
                        <span>
                          {
                            toolbox.find((tool) => tool.type === control.type)
                              ?.icon
                          }
                        </span>
                        {control.name}
                      </button>
                    ))
                  )}
                </div>
              ) : (
                <div className="ide-properties">
                  {!selected ? (
                    <div className="ide-no-selection">
                      <span>◈</span>
                      <b>No control selected</b>
                      <small>
                        Select a control on the canvas or in Project Explorer to
                        inspect its properties.
                      </small>
                    </div>
                  ) : (
                    <>
                      <div className="ide-selected-heading">
                        <span>{selectedTool?.icon}</span>
                        <div>
                          <b>{selected.name}</b>
                          <small>
                            {selectedTool?.label} · ID {selected.id}
                          </small>
                        </div>
                      </div>
                      <PropertySection title="General" defaultOpen>
                        <PropertyField label="Name">
                          <input
                            value={selected.name}
                            onChange={(event) =>
                              updateSelected({ name: event.target.value })
                            }
                          />
                        </PropertyField>
                        <PropertyField label="Text / Content">
                          <textarea
                            value={selected.text}
                            onChange={(event) =>
                              updateSelected({ text: event.target.value })
                            }
                          />
                        </PropertyField>
                        {selected.type === "card" && (
                          <PropertyField label="Description">
                            <textarea
                              value={selected.body ?? ""}
                              onChange={(event) =>
                                updateSelected({ body: event.target.value })
                              }
                            />
                          </PropertyField>
                        )}
                        <label className="ide-check">
                          <input
                            type="checkbox"
                            checked={selected.visible}
                            onChange={(event) =>
                              updateSelected({ visible: event.target.checked })
                            }
                          />{" "}
                          Visible
                        </label>
                      </PropertySection>
                      <PropertySection title="Size & Position" defaultOpen>
                        <div className="ide-property-grid">
                          <PropertyField label="X">
                            <input
                              type="number"
                              value={selected.x}
                              onChange={(event) =>
                                updateSelected({
                                  x: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Y">
                            <input
                              type="number"
                              value={selected.y}
                              onChange={(event) =>
                                updateSelected({
                                  y: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Width (%)">
                            <input
                              type="number"
                              min="1"
                              max="100"
                              value={selected.width}
                              onChange={(event) =>
                                updateSelected({
                                  width: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Height (px)">
                            <input
                              type="number"
                              min="1"
                              value={selected.height}
                              onChange={(event) =>
                                updateSelected({
                                  height: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                        </div>
                      </PropertySection>
                      <PropertySection title="Appearance" defaultOpen>
                        <div className="ide-property-grid">
                          <PropertyField label="Background">
                            <input
                              type="color"
                              value={selected.background}
                              onChange={(event) =>
                                updateSelected({
                                  background: event.target.value,
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Text colour">
                            <input
                              type="color"
                              value={selected.color}
                              onChange={(event) =>
                                updateSelected({ color: event.target.value })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Font size">
                            <input
                              type="number"
                              min="8"
                              max="96"
                              value={selected.fontSize}
                              onChange={(event) =>
                                updateSelected({
                                  fontSize: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Radius">
                            <input
                              type="number"
                              min="0"
                              max="48"
                              value={selected.radius}
                              onChange={(event) =>
                                updateSelected({
                                  radius: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                        </div>
                      </PropertySection>
                      <PropertySection title="Layout" defaultOpen>
                        <PropertyField label="Display">
                          <select
                            value={selected.display}
                            onChange={(event) =>
                              updateSelected({
                                display: event.target
                                  .value as DesignControl["display"],
                              })
                            }
                          >
                            <option value="block">Block</option>
                            <option value="flex">Flex</option>
                            <option value="grid">Grid</option>
                          </select>
                        </PropertyField>
                        <div className="ide-property-grid">
                          <PropertyField label="Direction">
                            <select
                              value={selected.direction}
                              onChange={(event) =>
                                updateSelected({
                                  direction: event.target
                                    .value as DesignControl["direction"],
                                })
                              }
                            >
                              <option value="row">Row</option>
                              <option value="column">Column</option>
                            </select>
                          </PropertyField>
                          <PropertyField label="Gap (px)">
                            <input
                              type="number"
                              min="0"
                              max="120"
                              value={selected.gap}
                              onChange={(event) =>
                                updateSelected({
                                  gap: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Padding (px)">
                            <input
                              type="number"
                              min="0"
                              max="160"
                              value={selected.padding}
                              onChange={(event) =>
                                updateSelected({
                                  padding: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Align items">
                            <select
                              value={selected.align}
                              onChange={(event) =>
                                updateSelected({
                                  align: event.target
                                    .value as DesignControl["align"],
                                })
                              }
                            >
                              <option value="stretch">Stretch</option>
                              <option value="start">Start</option>
                              <option value="center">Center</option>
                              <option value="end">End</option>
                            </select>
                          </PropertyField>
                          <PropertyField label="Justify">
                            <select
                              value={selected.justify}
                              onChange={(event) =>
                                updateSelected({
                                  justify: event.target
                                    .value as DesignControl["justify"],
                                })
                              }
                            >
                              <option value="start">Start</option>
                              <option value="center">Center</option>
                              <option value="end">End</option>
                              <option value="between">Space between</option>
                            </select>
                          </PropertyField>
                        </div>
                      </PropertySection>
                      <PropertySection
                        title={`Responsive · ${viewport}`}
                        defaultOpen
                      >
                        <p className="ide-responsive-note">
                          Overrides apply only to the selected viewport. Unset
                          values inherit the base desktop settings.
                        </p>
                        <div className="ide-property-grid">
                          <PropertyField label="Width (%)">
                            <input
                              type="number"
                              min="1"
                              max="100"
                              value={responsiveValue("width")}
                              onChange={(event) =>
                                updateResponsive(viewport, {
                                  width: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Height (px)">
                            <input
                              type="number"
                              min="1"
                              value={responsiveValue("height")}
                              onChange={(event) =>
                                updateResponsive(viewport, {
                                  height: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Font size (px)">
                            <input
                              type="number"
                              min="8"
                              max="96"
                              value={responsiveValue("fontSize")}
                              onChange={(event) =>
                                updateResponsive(viewport, {
                                  fontSize: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Padding (px)">
                            <input
                              type="number"
                              min="0"
                              max="160"
                              value={responsiveValue("padding")}
                              onChange={(event) =>
                                updateResponsive(viewport, {
                                  padding: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                          <PropertyField label="Gap (px)">
                            <input
                              type="number"
                              min="0"
                              max="120"
                              value={responsiveValue("gap")}
                              onChange={(event) =>
                                updateResponsive(viewport, {
                                  gap: Number(event.target.value),
                                })
                              }
                            />
                          </PropertyField>
                        </div>
                        <button
                          type="button"
                          className="ide-reset-responsive"
                          onClick={() => {
                            const next = { ...selected.responsive };
                            delete next[viewport];
                            updateSelected({ responsive: next });
                          }}
                        >
                          Reset {viewport} overrides
                        </button>
                      </PropertySection>
                      <PropertySection title="Arrange">
                        <div className="ide-property-actions">
                          <button
                            type="button"
                            onClick={() => moveSelected(-1)}
                          >
                            Move up
                          </button>
                          <button type="button" onClick={() => moveSelected(1)}>
                            Move down
                          </button>
                          <button type="button" onClick={duplicateSelected}>
                            Duplicate
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={removeSelected}
                          >
                            Delete
                          </button>
                        </div>
                      </PropertySection>
                    </>
                  )}
                </div>
              )}
            </aside>
          )}
        </main>
      )}
      {!showLeft && (
        <button
          className="ide-reopen-panel left"
          type="button"
          onClick={() => setShowLeft(true)}
        >
          Toolbox ‹
        </button>
      )}
      {!showRight && (
        <button
          className="ide-reopen-panel right"
          type="button"
          onClick={() => setShowRight(true)}
        >
          › Inspector
        </button>
      )}
    </div>
  );
}

function PropertySection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details className="ide-property-section" open={defaultOpen}>
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  );
}
function PropertyField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="ide-property-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

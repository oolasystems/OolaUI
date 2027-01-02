import { useEffect, useMemo, useState } from "react";
import TemplateLayoutPreview from "../../../../shared/components/TemplateLayoutPreview";
import type { CSSProperties } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ROUTE_PATHS } from "../../../../app/route-paths";
import {
  OolaAlert,
  OolaButton,
  OolaCard,
  OolaCheckbox,
  OolaDropdown,
  OolaInput,
  OolaTextarea,
} from "../../../../components";
import { projectService } from "../../../../shared/services/project-service";
import type {
  CreateProjectInput,
  Project,
  ProjectType,
} from "../../../../shared/types/project";
import { applicationShellService } from "../../../../shared/services/application-shell-service";
import type { ApplicationShell } from "../../../../shared/types/application-shell";

const stacks = [
  "React + Vite",
  "TypeScript",
  "Oola UI",
  "Tailwind CSS",
  "Axios",
  "React Router",
  "TanStack Query",
  "Chart.js",
  "Formik + Yup",
  "i18n",
  "PWA",
];
const templates = [
  {
    id: "left",
    name: "Header, Footer, Content, Left Sidebar",
    detail: "Ideal for admin, ERP and portal applications.",
    regions: ["header", "left_sidebar", "content", "footer"],
  },
  {
    id: "right",
    name: "Header, Footer, Content, Right Sidebar",
    detail: "For secondary tools, filters and contextual panels.",
    regions: ["header", "content", "right_sidebar", "footer"],
  },
  {
    id: "simple",
    name: "Header, Footer, Content",
    detail: "A clean layout for public sites and focused applications.",
    regions: ["header", "content", "footer"],
  },
];
const stepLabels = [
  "Project settings",
  "Visual template",
  "Template customization",
  "Review & save",
];
const regionLabels = {
  header: "Header",
  left_sidebar: "Left Sidebar",
  content: "Content",
  right_sidebar: "Right Sidebar",
  footer: "Footer",
} as const;
type ShellRegion = keyof typeof regionLabels;

export default function ProjectWizardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const plannerState = location.state as {
    description?: string;
    name?: string;
    projectType?: ProjectType;
    language?: string;
    framework?: string;
    stack?: string[];
  } | null;
  const { projectId } = useParams();
  const isEditing = Boolean(projectId);
  const [loadingProject, setLoadingProject] = useState(isEditing);
  const [step, setStep] = useState(1);
  const [name, setName] = useState(plannerState?.name ?? "");
  const [description, setDescription] = useState(
    plannerState?.description ?? "",
  );
  const [projectType, setProjectType] = useState<ProjectType>(
    plannerState?.projectType ?? "web",
  );
  const [language, setLanguage] = useState(
    plannerState?.language ?? "TypeScript",
  );
  const [framework, setFramework] = useState(
    plannerState?.framework ?? "React + Vite",
  );
  const [stack, setStack] = useState(
    plannerState?.stack ?? ["React + Vite", "TypeScript", "Oola UI"],
  );
  const [template, setTemplate] = useState("left");
  const [shellCatalog, setShellCatalog] = useState<ApplicationShell[]>([]);
  const [applicationShellId, setApplicationShellId] = useState<
    number | undefined
  >(undefined);
  const [shellLayout, setShellLayout] = useState<
    NonNullable<Project["shell_layout"]>
  >({ regions: templates[0].regions });
  const [sidebarMode, setSidebarMode] = useState("expanded");
  const [containerWidth, setContainerWidth] = useState("fluid");
  const [contentPadding, setContentPadding] = useState("24");
  const [showBreadcrumbs, setShowBreadcrumbs] = useState(true);
  const [showPageTitle, setShowPageTitle] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const folderName = useMemo(
    () =>
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "new-project",
    [name],
  );

  useEffect(() => {
    let cancelled = false;
    void applicationShellService
      .list()
      .then((result) => {
        if (!cancelled) {
          setShellCatalog(result.data);
          if (!projectId) {
            const defaultShell = result.data.find(
              (item) => item.slug === "header-left-sidebar",
            );
            if (defaultShell) {
              setApplicationShellId(Number(defaultShell.id));
              setShellLayout((current) => ({
                ...current,
                regions: defaultShell.layout.regions,
              }));
            }
          }
        }
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load application shell library.");
      });
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  useEffect(() => {
    if (!projectId) return;

    let cancelled = false;
    async function loadProject() {
      try {
        const result = await projectService.get(Number(projectId));
        if (cancelled) return;
        const project = result.data;
        setName(project.name);
        setDescription(project.description ?? "");
        setProjectType(project.project_type);
        setLanguage(project.language);
        setFramework(project.framework);
        setStack(project.tech_stack ?? []);
        setApplicationShellId(project.application_shell_id ?? undefined);

        const savedShell = project.shell_layout ?? {
          regions: templates[0].regions,
        };
        setShellLayout(savedShell);
        setSidebarMode(savedShell.sidebar_mode ?? "expanded");
        setContainerWidth(savedShell.container_width ?? "fluid");
        setContentPadding(String(savedShell.content_padding ?? 24));
        setShowBreadcrumbs(savedShell.show_breadcrumbs ?? true);
        setShowPageTitle(savedShell.show_page_title ?? true);
        const regions = savedShell.regions ?? [];
        if (regions.includes("right_sidebar")) setTemplate("right");
        else if (!regions.includes("left_sidebar")) setTemplate("simple");
        else setTemplate("left");
      } catch (err) {
        if (!cancelled)
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load project details.",
          );
      } finally {
        if (!cancelled) setLoadingProject(false);
      }
    }

    void loadProject();
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  function toggleStack(item: string) {
    setStack((current) =>
      current.includes(item)
        ? current.filter((value) => value !== item)
        : [...current, item],
    );
  }

  function selectTemplate(templateId: string) {
    setTemplate(templateId);
    const selectedShell = shellCatalog.find(
      (item) => String(item.id) === templateId,
    );
    if (selectedShell) {
      setApplicationShellId(Number(selectedShell.id));
      setShellLayout((current) => ({
        ...current,
        regions: selectedShell.layout.regions,
      }));
      return;
    }
    const selected = templates.find((item) => item.id === templateId);
    if (selected) {
      setApplicationShellId(undefined);
      setShellLayout((current) => ({ ...current, regions: selected.regions }));
    }
  }

  function toggleRegion(region: ShellRegion) {
    if (region === "content") return;
    setShellLayout((current) => ({
      ...current,
      regions: current.regions.includes(region)
        ? current.regions.filter((item) => item !== region)
        : [...current.regions, region],
    }));
  }

  async function saveProject() {
    setSaving(true);
    setError("");
    try {
      const input: CreateProjectInput = {
        name: name.trim(),
        description,
        project_type: projectType,
        language,
        framework,
        tech_stack: stack,
        application_shell_id: applicationShellId ?? null,
        shell_layout: {
          ...shellLayout,
          sidebar_mode: sidebarMode,
          container_width: containerWidth,
          content_padding: Number(contentPadding),
          show_breadcrumbs: showBreadcrumbs,
          show_page_title: showPageTitle,
        },
      };

      if (projectId) {
        await projectService.update(Number(projectId), input);
        navigate(ROUTE_PATHS.studio.projects);
      } else {
        const result = await projectService.create(input);
        navigate(ROUTE_PATHS.studio.projectTemplate(result.data.id));
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isEditing
            ? "Unable to save project changes."
            : "Unable to create project.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loadingProject)
    return (
      <section className="panel project-empty">
        Loading project details…
      </section>
    );

  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">
            {isEditing
              ? `Edit project · Step ${step} of 3`
              : `Project setup · Step ${step} of 3`}
          </div>
          <h1>{isEditing ? "Edit Project" : "Create a New Project"}</h1>
          <p className="lead">
            {isEditing
              ? "Review and update every stage of your project configuration. Your existing workspace and saved pages will be preserved."
              : "Plan, configure and create a new application workspace."}
          </p>
        </div>
        <Link className="btn" to={ROUTE_PATHS.studio.projects}>
          Cancel
        </Link>
      </div>

      <div className="project-steps" aria-label="Project setup steps">
        {stepLabels.slice(0, isEditing ? 4 : 3).map((label, index) => (
          <button
            type="button"
            key={label}
            className={
              step === index + 1 ? "active" : step > index + 1 ? "complete" : ""
            }
            aria-current={step === index + 1 ? "step" : undefined}
            onClick={() => setStep(index + 1)}
          >
            <b>{step > index + 1 ? "✓" : index + 1}</b>
            {label}
          </button>
        ))}
      </div>

      {error && <OolaAlert variant="error">{error}</OolaAlert>}

      {step === 1 && (
        <section className="panel project-wizard-panel">
          <div className="project-section-heading">
            <span>01</span>
            <div>
              <h2>Project settings</h2>
              <p>
                Choose the application type, language, framework and commonly
                used technologies.
              </p>
            </div>
          </div>
          <div className="field">
            <span>Project name *</span>
            <OolaInput
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Employee Management App"
              maxLength={120}
            />
          </div>
          <div className="field">
            <span>Application description</span>
            <OolaTextarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Briefly describe the purpose and main features of your application."
              maxLength={2000}
              rows={4}
            />
          </div>
          <div className="form-row">
            <label className="field">
              <span>Language</span>
              <OolaDropdown
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                options={[
                  { value: "TypeScript", label: "TypeScript" },
                  { value: "JavaScript", label: "JavaScript" },
                  { value: "C#", label: "C#" },
                  { value: "PHP", label: "PHP" },
                  { value: "Python", label: "Python" },
                  { value: "Java", label: "Java" },
                ]}
              />
            </label>
            <label className="field">
              <span>Framework</span>
              <OolaDropdown
                value={framework}
                onChange={(event) => setFramework(event.target.value)}
                options={[
                  { value: "React + Vite", label: "React + Vite" },
                  {
                    value: "React Native + Expo",
                    label: "React Native + Expo",
                  },
                  { value: "Angular", label: "Angular" },
                  { value: "Vue + Vite", label: "Vue + Vite" },
                  { value: "Laravel", label: "Laravel" },
                  { value: ".NET 10", label: ".NET 10" },
                ]}
              />
            </label>
          </div>
          <div className="field">
            <span>Project type *</span>
            <div className="project-type-options">
              {(
                [
                  ["web", "▣", "Web Application"],
                  ["mobile", "▯", "Mobile Application"],
                  ["windows", "▦", "Windows Application"],
                ] as const
              ).map(([value, icon, label]) => (
                <button
                  type="button"
                  key={value}
                  className={projectType === value ? "selected" : ""}
                  aria-pressed={projectType === value}
                  onClick={() => setProjectType(value)}
                >
                  <b>{icon}</b>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <span>Technology stack</span>
            <div className="project-stack-options">
              {stacks.map((item) => (
                <label
                  key={item}
                  className={stack.includes(item) ? "selected" : ""}
                >
                  <OolaCheckbox
                    checked={stack.includes(item)}
                    onChange={() => toggleStack(item)}
                    aria-label={item}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
          <div className="project-wizard-actions">
            <span className="muted small">
              You can change these settings later.
            </span>
            <OolaButton
              variant="primary"
              type="button"
              disabled={!name.trim()}
              onClick={() => setStep(2)}
            >
              Next: Select template →
            </OolaButton>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="panel project-wizard-panel">
          <div className="project-section-heading">
            <span>02</span>
            <div>
              <h2>Select a visual template</h2>
              <p>
                Choose a starting application shell. You can customize shared
                regions later.
              </p>
            </div>
          </div>
          <div className="project-template-options">
            {templates.map((item) => (
              <button
                type="button"
                key={item.id}
                className={template === item.id ? "selected" : ""}
                aria-pressed={template === item.id}
                onClick={() => selectTemplate(item.id)}
              >
                <TemplateLayoutPreview
                  regions={item.regions}
                  label={`${item.name} layout preview`}
                />
                <strong>{item.name}</strong>
                <small>{item.detail}</small>
                <span>
                  {template === item.id ? "✓ Selected" : "Select template"}
                </span>
              </button>
            ))}
          </div>
          {shellCatalog.length > 0 && (
            <>
              <h3>Application Shell Library</h3>
              <p className="muted small">
                Choose a built-in shell or one of your saved custom shells.
              </p>
              <div className="project-template-options">
                {shellCatalog.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={
                      applicationShellId === Number(item.id) ? "selected" : ""
                    }
                    aria-pressed={applicationShellId === Number(item.id)}
                    onClick={() => selectTemplate(String(item.id))}
                  >
                    <TemplateLayoutPreview
                      regions={item.layout.regions}
                      label={`${item.name} layout preview`}
                    />
                    <strong>{item.name}</strong>
                    <small>{item.description}</small>
                    <span>
                      {item.is_system ? "Built-in" : "My Custom Shell"}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="project-wizard-actions">
            <button className="btn" type="button" onClick={() => setStep(1)}>
              ← Back
            </button>
            <OolaButton
              variant="primary"
              type="button"
              onClick={() => setStep(3)}
            >
              Next: Review →
            </OolaButton>
          </div>
        </section>
      )}

      {isEditing && step === 3 && (
        <section className="panel project-wizard-panel">
          <div className="project-section-heading">
            <span>03</span>
            <div>
              <h2>Customize application shell</h2>
              <p>
                Configure the Header, Footer, Sidebars and Content area. Review
                the changes in the live preview before saving.
              </p>
            </div>
          </div>
          <div className="shell-customizer-grid shell-customizer-grid-optimized">
            <OolaCard className="shell-preview-panel" padding="md">
              <div className="shell-preview-heading">
                <div>
                  <h2>Live application preview</h2>
                  <p className="muted small">
                    Your shell changes are reflected here immediately.
                  </p>
                </div>
                <span className="pill">Desktop · 1440 × 900</span>
              </div>
              <div
                className={`shell-live-preview sidebar-${sidebarMode} width-${containerWidth}`}
                style={
                  { "--shell-padding": `${contentPadding}px` } as CSSProperties
                }
              >
                {shellLayout.regions.includes("header") && (
                  <div className="shell-preview-header">
                    <b>oola ui</b>
                    <span>Dashboard Employees Reports</span>
                    <span>◉ ◌</span>
                  </div>
                )}
                <div className="shell-preview-body">
                  {shellLayout.regions.includes("left_sidebar") && (
                    <div className="shell-preview-sidebar">
                      <b>Navigation</b>
                      <span>⌂ Dashboard</span>
                      <span>♙ Employees</span>
                      <span>▦ Departments</span>
                      <span>▤ Reports</span>
                    </div>
                  )}
                  <main className="shell-preview-content">
                    {showBreadcrumbs && (
                      <small>Home › {name || "Project"}</small>
                    )}
                    {showPageTitle && <h3>Page title</h3>}
                    <div className="shell-preview-placeholder">
                      <b>Content Area</b>
                      <span>Design your pages with reusable components.</span>
                      <div>
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  </main>
                  {shellLayout.regions.includes("right_sidebar") && (
                    <div className="shell-preview-right">
                      <b>Properties</b>
                      <i />
                      <i />
                      <i />
                    </div>
                  )}
                </div>
                {shellLayout.regions.includes("footer") && (
                  <div className="shell-preview-footer">
                    © 2027 Oola Systems. All rights reserved.
                  </div>
                )}
              </div>
            </OolaCard>
            <aside className="shell-settings">
              <h2>Customize Application Shell</h2>
              <OolaCard
                className="shell-control-row shell-control-row-regions shell-control-card"
                padding="sm"
                aria-label="Shell components"
              >
                <h3>Shell Components</h3>
                {(Object.keys(regionLabels) as ShellRegion[]).map((region) => (
                  <div className="shell-toggle" key={region}>
                    <span>{regionLabels[region]}</span>
                    <OolaCheckbox
                      checked={shellLayout.regions.includes(region)}
                      disabled={region === "content"}
                      onChange={() => toggleRegion(region)}
                      aria-label={regionLabels[region]}
                    />
                  </div>
                ))}
              </OolaCard>
              <OolaCard
                className="shell-control-row shell-control-row-options shell-control-card"
                padding="sm"
                aria-label="Layout options"
              >
                <h3>Layout Options</h3>
                <label className="field">
                  <span>Sidebar mode</span>
                  <OolaDropdown
                    value={sidebarMode}
                    onChange={(event) => setSidebarMode(event.target.value)}
                    options={[
                      { value: "expanded", label: "Expanded" },
                      { value: "collapsed", label: "Collapsed" },
                      { value: "rail", label: "Rail" },
                    ]}
                    aria-label="Sidebar mode"
                  />
                </label>
                <label className="field">
                  <span>Container width</span>
                  <OolaDropdown
                    value={containerWidth}
                    onChange={(event) => setContainerWidth(event.target.value)}
                    options={[
                      { value: "fluid", label: "Fluid (Full Width)" },
                      { value: "wide", label: "Wide" },
                      { value: "contained", label: "Contained" },
                    ]}
                    aria-label="Container width"
                  />
                </label>
                <label className="field">
                  <span>Content padding</span>
                  <OolaDropdown
                    value={contentPadding}
                    onChange={(event) => setContentPadding(event.target.value)}
                    options={[
                      { value: "16", label: "Small (16 px)" },
                      { value: "24", label: "Medium (24 px)" },
                      { value: "32", label: "Large (32 px)" },
                    ]}
                    aria-label="Content padding"
                  />
                </label>
              </OolaCard>
              <OolaCard
                className="shell-control-row shell-control-row-display shell-control-card"
                padding="sm"
                aria-label="Display options"
              >
                <div className="shell-toggle">
                  <span>Show breadcrumbs</span>
                  <OolaCheckbox
                    checked={showBreadcrumbs}
                    onChange={(event) => setShowBreadcrumbs(event.target.checked)}
                    aria-label="Show breadcrumbs"
                  />
                </div>
                <div className="shell-toggle">
                  <span>Show page title area</span>
                  <OolaCheckbox
                    checked={showPageTitle}
                    onChange={(event) => setShowPageTitle(event.target.checked)}
                    aria-label="Show page title area"
                  />
                </div>
              </OolaCard>
            </aside>
          </div>
          <div className="project-wizard-actions">
            <button className="btn" type="button" onClick={() => setStep(2)}>
              ← Back
            </button>
            <OolaButton
              variant="primary"
              type="button"
              onClick={() => setStep(4)}
            >
              Next: Review →
            </OolaButton>
          </div>
        </section>
      )}

      {step === (isEditing ? 4 : 3) && (
        <section className="panel project-wizard-panel">
          <div className="project-section-heading">
            <span>{isEditing ? "04" : "03"}</span>
            <div>
              <h2>Review project changes</h2>
              <p>
                Confirm the updated configuration before saving. Your existing
                workspace and saved pages will be preserved.
              </p>
            </div>
          </div>
          <div className="project-review-grid">
            <div>
              <small>PROJECT NAME</small>
              <strong>{name}</strong>
            </div>
            <div>
              <small>PROJECT TYPE</small>
              <strong>{projectType} application</strong>
            </div>
            <div>
              <small>LANGUAGE</small>
              <strong>{language}</strong>
            </div>
            <div>
              <small>FRAMEWORK</small>
              <strong>{framework}</strong>
            </div>
            <div className="wide">
              <small>APPLICATION DESCRIPTION</small>
              <strong>{description || "No description provided."}</strong>
            </div>
            <div className="wide">
              <small>TECHNOLOGY STACK</small>
              <div className="project-stack">
                {stack.length ? (
                  stack.map((item) => <span key={item}>{item}</span>)
                ) : (
                  <span>None selected</span>
                )}
              </div>
            </div>
            <div className="wide">
              <small>VISUAL TEMPLATE & SHELL CUSTOMIZATION</small>
              <strong>
                {shellCatalog.find(
                  (item) => Number(item.id) === applicationShellId,
                )?.name ??
                  templates.find((item) => item.id === template)?.name ??
                  "Custom shell"}
              </strong>
              <p className="muted small">
                Regions: {shellLayout.regions.join(", ")}
              </p>
              <p className="muted small">
                Sidebar: {sidebarMode}; Container: {containerWidth}; Padding:{" "}
                {contentPadding}px; Breadcrumbs:{" "}
                {showBreadcrumbs ? "On" : "Off"}; Page title:{" "}
                {showPageTitle ? "On" : "Off"}
              </p>
            </div>
            <div className="wide">
              <small>SERVER WORKSPACE</small>
              <strong>
                {isEditing
                  ? "Existing workspace will be preserved"
                  : `Private OolaUI workspace / ${folderName}`}
              </strong>
              <p className="muted small">
                {isEditing
                  ? "Saving these changes will update this project without creating a new workspace or deleting saved pages."
                  : "The server assigns a secure unique workspace location when the project is created. No local Windows folder is required in this phase."}
              </p>
            </div>
          </div>
          <div className="project-wizard-actions">
            <button
              className="btn"
              type="button"
              onClick={() => setStep(isEditing ? 3 : 2)}
            >
              ← Back
            </button>
            <OolaButton
              variant="primary"
              type="button"
              disabled={saving || !name.trim()}
              onClick={() => void saveProject()}
            >
              {saving
                ? isEditing
                  ? "Saving changes…"
                  : "Creating workspace…"
                : isEditing
                  ? "Save Changes"
                  : "Create project and workspace →"}
            </OolaButton>
          </div>
        </section>
      )}
    </>
  );
}

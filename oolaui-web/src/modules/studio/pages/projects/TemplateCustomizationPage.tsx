
import { useEffect, useState } from "react";
import { OolaAlert, OolaButton, OolaCard, OolaCheckbox, OolaDropdown } from "../../../../components";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ROUTE_PATHS } from "../../../../app/route-paths";
import { projectService } from "../../../../shared/services/project-service";
import { templateService } from "../../../../shared/services/template-service";
import TemplateLayoutPreview from "../../../../shared/components/TemplateLayoutPreview";
import type { Project } from "../../../../shared/types/project";
import type {
  Template,
  TemplateRegion,
} from "../../../../shared/types/template";

const regionLabels: Record<TemplateRegion, string> = {
  header: "Header",
  left_sidebar: "Left Sidebar",
  content: "Content",
  right_sidebar: "Right Sidebar",
  footer: "Footer",
};

const defaultRegions: TemplateRegion[] = [
  "header",
  "left_sidebar",
  "content",
  "footer",
];

export default function TemplateCustomizationPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedId, setSelectedId] = useState<number | string | null>(null);
  const [regions, setRegions] = useState<TemplateRegion[]>(defaultRegions);
  const [sidebarMode, setSidebarMode] = useState("expanded");
  const [containerWidth, setContainerWidth] = useState("fluid");
  const [contentPadding, setContentPadding] = useState("24");
  const [showBreadcrumbs, setShowBreadcrumbs] = useState(true);
  const [showPageTitle, setShowPageTitle] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchProjectAndTemplates() {
      if (!projectId) {
        if (!cancelled) {
          setError("Project ID is missing.");
          setLoading(false);
        }
        return;
      }

      try {
        const [projectResult, templateResult] = await Promise.all([
          projectService.get(Number(projectId)),
          templateService.list(),
        ]);

        if (cancelled) return;

        const current = projectResult.data;
        const availableTemplates = templateResult.data;

        setProject(current);
        setTemplates(availableTemplates);

        const saved = current.shell_layout;
        const savedRegions = (saved?.regions ??
          defaultRegions) as TemplateRegion[];

        setRegions(savedRegions);

        setSelectedId(
          current.template_id ??
            availableTemplates.find(
              (item) =>
                item.regions.length === savedRegions.length &&
                item.regions.every((region) =>
                  savedRegions.includes(region),
                ),
            )?.id ??
            null,
        );

        setSidebarMode(saved?.sidebar_mode ?? "expanded");
        setContainerWidth(saved?.container_width ?? "fluid");
        setContentPadding(String(saved?.content_padding ?? 24));
        setShowBreadcrumbs(saved?.show_breadcrumbs ?? true);
        setShowPageTitle(saved?.show_page_title ?? true);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load project settings.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchProjectAndTemplates();

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  function chooseTemplate(template: Template) {
    setSelectedId(template.id);
    setRegions(template.regions);
  }

  function toggleRegion(region: TemplateRegion) {
    if (region === "content") return;

    setRegions((current) =>
      current.includes(region)
        ? current.filter((item) => item !== region)
        : [...current, region],
    );
  }

  async function saveAndContinue() {
    if (!project) return;

    setSaving(true);
    setError("");

    try {
      await projectService.update(project.id, {
        template_id: selectedId ? Number(selectedId) : undefined,
        shell_layout: {
          regions,
          sidebar_mode: sidebarMode,
          container_width: containerWidth,
          content_padding: Number(contentPadding),
          show_breadcrumbs: showBreadcrumbs,
          show_page_title: showPageTitle,
        },
      });

      navigate(ROUTE_PATHS.studio.projectDesign(project.id));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save application shell.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <section className="panel project-empty">
        Loading application shell…
      </section>
    );
  }

  if (!project) {
    return (
      <section className="panel project-empty">
        <h2>Project unavailable</h2>
        <p>{error || "The requested project could not be found."}</p>
        <OolaButton variant="outline" onClick={() => navigate(ROUTE_PATHS.studio.projects)}>
          Back to projects
        </OolaButton>
      </section>
    );
  }

  return (
    <div className="shell-customizer">
      <div className="page-head">
        <div>
          <div className="eyebrow">Project setup · Step 2 of 3</div>
          <h1>Template Customization</h1>
          <p className="lead">
            Customize the application shell for{" "}
            <strong>{project.name}</strong>.
          </p>
        </div>

        <div className="actions">
          <OolaButton variant="outline" onClick={() => navigate(ROUTE_PATHS.studio.projects)}>
            Cancel
          </OolaButton>
          <OolaButton loading={saving} onClick={() => void saveAndContinue()}>
            {saving ? "Saving…" : "Continue to Page Design →"}
          </OolaButton>
        </div>
      </div>

      {error && <OolaAlert variant="error">{error}</OolaAlert>}

      <div className="shell-customizer-grid">
        <OolaCard className="shell-library" title="Template Collections" description="Choose a starting application shell." padding="md">
          {templates.map((template) => (
            <OolaButton
              type="button"
              key={template.id}
              variant={selectedId === template.id ? "secondary" : "outline"}
              className={`shell-template-choice ${selectedId === template.id ? "selected" : ""}`}
              onClick={() => chooseTemplate(template)}
            >
              <TemplateLayoutPreview regions={template.regions} size="compact" label={`${template.name} layout preview`} />

              <span>
                <strong>{template.name}</strong>
                <small>{template.description}</small>
              </span>

              {selectedId === template.id && <b>✓</b>}
            </OolaButton>
          ))}
      </OolaCard>

        <OolaCard className="shell-preview-panel" padding="md">
          <div className="shell-preview-heading">
            <div>
              <h2>Live application preview</h2>
              <p className="muted small">
                Changes are reflected here before saving.
              </p>
            </div>

            <span className="pill">Desktop · 1440 × 900</span>
          </div>

          <div
            className={`shell-live-preview sidebar-${sidebarMode} width-${containerWidth}`}
            style={
              {
                "--shell-padding": `${contentPadding}px`,
              } as React.CSSProperties
            }
          >
            {regions.includes("header") && (
              <div className="shell-preview-header">
                <b>oola ui</b>
                <span>Dashboard Employees Reports</span>
                <span>◉ ◌</span>
              </div>
            )}

            <div className="shell-preview-body">
              {regions.includes("left_sidebar") && (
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
                  <small>Home › {project.name}</small>
                )}

                {showPageTitle && <h3>Page title</h3>}

                <div className="shell-preview-placeholder">
                  <b>Content Area</b>
                  <span>
                    Design your page with reusable components.
                  </span>

                  <div>
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </main>

              {regions.includes("right_sidebar") && (
                <div className="shell-preview-right">
                  <b>Properties</b>
                  <i />
                  <i />
                  <i />
                </div>
              )}
            </div>

            {regions.includes("footer") && (
              <div className="shell-preview-footer">
                © 2027 Oola Systems. All rights reserved.
              </div>
            )}
          </div>
        </OolaCard>

        <aside className="shell-settings">
          <h2>Customize Application Shell</h2>
          <OolaCard className="shell-control-card shell-control-row-regions" title="Shell Components" padding="md">

          {(Object.keys(regionLabels) as TemplateRegion[]).map(
            (region) => (
              <OolaCheckbox
                key={region}
                className="shell-toggle"
                label={regionLabels[region]}
                checked={regions.includes(region)}
                disabled={region === "content"}
                onChange={() => toggleRegion(region)}
              />
            ),
          )}

          </OolaCard>
          <OolaCard className="shell-control-card shell-control-row-options" title="Layout Options" padding="md">
          <label className="field">
            <span>Sidebar mode</span>
            <OolaDropdown value={sidebarMode} onChange={(event) => setSidebarMode(event.target.value)} options={[
              { value: "expanded", label: "Expanded" },
              { value: "collapsed", label: "Collapsed" },
              { value: "rail", label: "Rail" },
            ]} />
          </label>

          <label className="field">
            <span>Container width</span>
            <OolaDropdown value={containerWidth} onChange={(event) => setContainerWidth(event.target.value)} options={[
              { value: "fluid", label: "Fluid (Full Width)" },
              { value: "wide", label: "Wide" },
              { value: "contained", label: "Contained" },
            ]} />
          </label>

          <label className="field">
            <span>Content padding</span>
            <OolaDropdown value={contentPadding} onChange={(event) => setContentPadding(event.target.value)} options={[
              { value: "16", label: "Small (16 px)" },
              { value: "24", label: "Medium (24 px)" },
              { value: "32", label: "Large (32 px)" },
            ]} />
          </label>

          </OolaCard>
          <OolaCard className="shell-control-card shell-control-row-display" title="Display Options" padding="md">
          <OolaCheckbox className="shell-toggle" label="Show breadcrumbs" checked={showBreadcrumbs} onChange={(event) => setShowBreadcrumbs(event.target.checked)} />
          <OolaCheckbox className="shell-toggle" label="Show page title area" checked={showPageTitle} onChange={(event) => setShowPageTitle(event.target.checked)} />

          <div className="shell-settings-note">
            ⓘ These settings can be changed later.
          </div>
          </OolaCard>
        </aside>
      </div>

      <div className="shell-customizer-footer">
        <Link className="btn" to={ROUTE_PATHS.studio.projects}>
          ← Back to projects
        </Link>

        <OolaButton loading={saving} onClick={() => void saveAndContinue()}>
          {saving ? "Saving…" : "Continue to Page Design →"}
        </OolaButton>
      </div>
    </div>
  );
}



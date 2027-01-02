import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "../../../../app/route-paths";
import { applicationShellService } from "../../../../shared/services/application-shell-service";
import type {
  ApplicationShell,
  ApplicationShellInput,
} from "../../../../shared/types/application-shell";
import type { TemplateRegion } from "../../../../shared/types/template";
import TemplateLayoutPreview from "../../../../shared/components/TemplateLayoutPreview";
import {
  OolaAlert,
  OolaBadge,
  OolaButton,
  OolaCard,
  OolaCheckbox,
  OolaDropdown,
  OolaInput,
  OolaSearch,
  OolaTextarea,
} from "../../../../components";

const regions: TemplateRegion[] = [
  "header",
  "left_sidebar",
  "content",
  "right_sidebar",
  "footer",
];
const labels: Record<TemplateRegion, string> = {
  header: "Header",
  left_sidebar: "Left Sidebar",
  content: "Content Area",
  right_sidebar: "Right Sidebar",
  footer: "Footer",
};
const empty: ApplicationShellInput = {
  name: "",
  category: "Custom",
  description: "",
  regions: ["header", "left_sidebar", "content", "footer"],
};
export default function ApplicationShellLibraryPage() {
  const [items, setItems] = useState<ApplicationShell[]>([]);
  const [selected, setSelected] = useState<ApplicationShell | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [form, setForm] = useState<ApplicationShellInput>(empty);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<ApplicationShell | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await applicationShellService.list({
        search: query,
        category,
      });
      setItems(result.data);
      setSelected(
        (current) =>
          result.data.find((x) => x.id === current?.id) ??
          result.data[0] ??
          null,
      );
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Unable to load application shells.",
      );
    } finally {
      setLoading(false);
    }
  }, [query, category]);
  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 200);
    return () => window.clearTimeout(timer);
  }, [load]);
  const filtered = useMemo(() => items, [items]);
  async function save() {
    try {
      const result = editing
        ? await applicationShellService.update(editing.id, form)
        : await applicationShellService.create(form);
      setNotice(editing ? "Custom shell updated." : "Custom shell created.");
      setCreating(false);
      setEditing(null);
      setForm(empty);
      await load();
      setSelected(result.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save shell.");
    }
  }
  function startEdit(shell: ApplicationShell) {
    setEditing(shell);
    setForm({
      name: shell.name,
      category: shell.category,
      description: shell.description ?? "",
      regions: [...shell.layout.regions],
    });
    setCreating(true);
  }
  async function duplicate(shell: ApplicationShell) {
    try {
      const result = await applicationShellService.duplicate(shell.id);
      setNotice("Shell duplicated to your custom library.");
      await load();
      setSelected(result.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to duplicate shell.");
    }
  }
  async function remove(shell: ApplicationShell) {
    if (!window.confirm(`Delete custom shell “${shell.name}”?`)) return;
    try {
      await applicationShellService.remove(shell.id);
      setNotice("Custom shell deleted.");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to delete shell.");
    }
  }
  function toggleRegion(region: TemplateRegion) {
    setForm((current) => ({
      ...current,
      regions: current.regions.includes(region)
        ? current.regions.filter((x) => x !== region)
        : [...current.regions, region],
    }));
  }
  return (
    <div className="shell-admin-page">
      <div className="shell-admin-breadcrumb">
        ⌂ › Application Shells › Shell Library
      </div>
      <div className="shell-admin-heading">
        <div>
          <h1>Application Shell Library</h1>
          <p>
            Browse built-in shells and manage your own reusable project layouts.
          </p>
        </div>
        <OolaButton
          variant="primary"
          type="button"
          onClick={() => {
            setCreating((v) => !v);
            setEditing(null);
            setForm(empty);
            setError("");
          }}
        >
          ＋ Create Custom Shell
        </OolaButton>
      </div>
      {notice && (
        <OolaAlert variant="success" dismissible onDismiss={() => setNotice("")}>
          {notice}
        </OolaAlert>
      )}
      {error && (
        <OolaAlert variant="error">{error}</OolaAlert>
      )}
      {creating && (
        <OolaCard className="shell-admin-form-card" padding="lg">
          <h2>{editing ? "Edit Custom Shell" : "Create Custom Shell"}</h2>
          <div className="form-row">
            <label className="field">
              <span>Name *</span>
              <OolaInput
                value={form.name}
                onChange={(e) =>
                  setForm((v) => ({ ...v, name: e.target.value }))
                }
              />
            </label>
            <label className="field">
              <span>Category</span>
              <OolaInput
                value={form.category}
                onChange={(e) =>
                  setForm((v) => ({ ...v, category: e.target.value }))
                }
              />
            </label>
          </div>
          <label className="field">
            <span>Description</span>
            <OolaTextarea rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((v) => ({ ...v, description: e.target.value }))
              }
            />
          </label>
          <fieldset className="field shell-region-field">
            <legend>Shell regions</legend>
            <div
              className="shell-region-options"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                gap: "10px",
                alignItems: "stretch",
              }}
            >
              {regions.map((region) => (
                <label
                  key={region}
                  className="shell-toggle"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    minWidth: 0,
                    padding: "12px 14px",
                    border: "1px solid var(--border, currentColor)",
                    borderRadius: "8px",
                  }}
                >
                  <span>{labels[region]}</span>
                  <OolaCheckbox
                    checked={form.regions.includes(region)}
                    disabled={region === "content"}
                    onChange={() => toggleRegion(region)}
                    aria-label={`Include ${labels[region]}`}
                  />
                </label>
              ))}
            </div>
          </fieldset>
          <div className="project-wizard-actions">
            <OolaButton
              variant="secondary"
              type="button"
              onClick={() => {
                setCreating(false);
                setEditing(null);
                setForm(empty);
              }}
            >
              Cancel
            </OolaButton>
            <OolaButton
              variant="primary"
              type="button"
              disabled={!form.name.trim() || !form.regions.includes("content")}
              onClick={() => void save()}
            >
              {editing ? "Update Custom Shell" : "Save Custom Shell"}
            </OolaButton>
          </div>
        </OolaCard>
      )}
      <div className="shell-admin-filters">
        <OolaSearch
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder="Search shells by name or keyword…"
          aria-label="Search shells"
        />
        <OolaDropdown
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter shell category"
          options={[
            { value: "All", label: "All" },
            ...[...new Set(items.map((x) => x.category))].map((x) => ({ value: x, label: x })),
          ]}
        />
        <OolaButton
          variant="secondary"
          type="button"
          onClick={() => {
            setQuery("");
            setCategory("All");
          }}
        >
          ↻ Reset
        </OolaButton>
      </div>
      <div className="shell-admin-tabs">
        <OolaBadge variant="primary">Available Shells ({filtered.length})</OolaBadge>
        <OolaBadge>Built-in ({filtered.filter((x) => x.is_system).length})</OolaBadge>
        <OolaBadge>My Custom ({filtered.filter((x) => !x.is_system).length})</OolaBadge>
      </div>
      {loading ? (
        <section className="panel project-empty">
          Loading application shells…
        </section>
      ) : (
        <div className="shell-admin-layout">
          <section>
            <div className="shell-admin-list-heading">
              <h2>Application Shell Templates</h2>
              <div>
                <OolaButton
                  variant={view === "grid" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setView("grid")}
                  type="button"
                  aria-label="Grid view"
                >
                  ▦
                </OolaButton>
                <OolaButton
                  variant={view === "list" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setView("list")}
                  type="button"
                  aria-label="List view"
                >
                  ☷
                </OolaButton>
              </div>
            </div>
            <div className={`shell-admin-cards ${view}`}>
              {filtered.map((shell) => (
                <button
                  className={`shell-admin-card ${selected?.id === shell.id ? "selected" : ""}`}
                  key={shell.id}
                  type="button"
                  onClick={() => setSelected(shell)}
                >
                  <TemplateLayoutPreview
                    regions={shell.layout.regions}
                    label={`${shell.name} layout preview`}
                  />
                  <strong>{shell.name}</strong>
                  <span className="shell-tags">
                    <small>{shell.is_system ? "Built-in" : "My Custom"}</small>
                    <small>Responsive</small>
                  </span>
                  <p>{shell.description}</p>
                </button>
              ))}
            </div>
            {!filtered.length && (
              <div className="panel project-empty">
                No application shells match your search.
              </div>
            )}
          </section>
          <aside className="shell-admin-detail panel">
            {selected ? (
              <>
                <h2>{selected.name}</h2>
                <TemplateLayoutPreview
                  regions={selected.layout.regions}
                  size="large"
                  label={`${selected.name} layout preview`}
                />
                <div className="shell-tags">
                  <small>{selected.is_system ? "Built-in" : "My Custom"}</small>
                  <small>Responsive</small>
                </div>
                <p>{selected.description}</p>
                <h3>Layout Structure</h3>
                <ul>
                  {selected.layout.regions.map((region) => (
                    <li key={region}>✓ {labels[region]}</li>
                  ))}
                </ul>
                <div className="project-card-actions">
                  <OolaButton
                    variant="secondary"
                    type="button"
                    onClick={() => void duplicate(selected)}
                  >
                    Duplicate to My Shells
                  </OolaButton>
                  {!selected.is_system && (
                    <>
                      <OolaButton
                        variant="secondary"
                        type="button"
                        onClick={() => startEdit(selected)}
                      >
                        Edit
                      </OolaButton>
                      <OolaButton
                        variant="secondary"
                        type="button"
                        onClick={() => void remove(selected)}
                      >
                        Delete
                      </OolaButton>
                    </>
                  )}
                </div>
              </>
            ) : (
              <p>Select a shell to view its details.</p>
            )}
            <Link className="btn" to={ROUTE_PATHS.studio.projects}>
              Back to Projects
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

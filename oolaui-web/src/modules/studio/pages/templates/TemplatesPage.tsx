import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  OolaAlert,
  OolaButton,
  OolaCheckbox,
  OolaFormField,
  OolaInput,
  OolaSearch,
  OolaTextarea,
} from "../../../../components";
import { templateService } from "../../../../shared/services/template-service";
import type {
  CreateTemplateInput,
  Template,
  TemplateRegion,
} from "../../../../shared/types/template";
import TemplateLayoutPreview from "../../../../shared/components/TemplateLayoutPreview";

const regionNames: Array<[TemplateRegion, string]> = [
  ["header", "Header"],
  ["left_sidebar", "Left Sidebar"],
  ["content", "Content"],
  ["right_sidebar", "Right Sidebar"],
  ["footer", "Footer"],
];

const blank: CreateTemplateInput = {
  name: "",
  category: "Web application",
  description: "",
  regions: ["header", "left_sidebar", "content", "footer"],
};

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [form, setForm] = useState<CreateTemplateInput>(blank);
  const [editing, setEditing] = useState<Template | null>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await templateService.list({ search: query });
      setTemplates(result.data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to load templates.");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 180);
    return () => window.clearTimeout(timer);
  }, [load]);

  function toggleRegion(region: TemplateRegion) {
    setForm((current) => ({
      ...current,
      regions: current.regions.includes(region)
        ? current.regions.filter((item) => item !== region)
        : [...current.regions, region],
    }));
  }

  function edit(template: Template) {
    setEditing(template);
    setForm({
      name: template.name,
      category: template.category ?? "Web application",
      description: template.description ?? "",
      regions: [...template.regions],
    });
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      if (editing) {
        await templateService.update(editing.id, { ...form, slug: editing.slug });
        setNotice("Template updated.");
      } else {
        await templateService.create(form);
        setNotice("Template created.");
      }
      setForm(blank);
      setEditing(null);
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save template.");
    } finally {
      setSaving(false);
    }
  }

  async function duplicate(template: Template) {
    setError("");
    setNotice("");
    try {
      await templateService.duplicate(template.id);
      setNotice("Template duplicated to your custom templates.");
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to duplicate template.");
    }
  }

  async function remove(template: Template) {
    if (template.is_system || !window.confirm(`Delete template “${template.name}”?`)) return;
    setError("");
    setNotice("");
    try {
      await templateService.remove(template.id);
      setNotice("Template deleted.");
      if (editing?.id === template.id) {
        setEditing(null);
        setForm(blank);
      }
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to delete template.");
    }
  }

  function cancelEdit() {
    setEditing(null);
    setForm(blank);
  }

  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">Design workspace</div>
          <h1>Template Gallery</h1>
          <p className="lead">
            Choose a ready-made layout or create a reusable template from application regions.
          </p>
        </div>
        <OolaButton
          variant="secondary"
          type="button"
          onClick={() => window.location.assign("/studio/tokens")}
        >
          Design tokens
        </OolaButton>
      </div>

      {error && <OolaAlert variant="error" dismissible onDismiss={() => setError("")}>{error}</OolaAlert>}
      {notice && <OolaAlert variant="success" dismissible onDismiss={() => setNotice("")}>{notice}</OolaAlert>}

      <section className="panel builder">
        <h2>{editing ? "Edit custom template" : "Create a template"}</h2>
        <p className="muted small">
          Built-in templates are read-only. Duplicate one to customize it.
        </p>
        <div className="builder-grid">
          <form className="stack" onSubmit={(event) => void save(event)}>
            <div className="form-row">
              <OolaFormField label="Template name" htmlFor="template-name" required>
                <OolaInput
                  id="template-name"
                  required
                  maxLength={120}
                  placeholder="e.g. Student Portal"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                />
              </OolaFormField>
              <OolaFormField label="Category" htmlFor="template-category" required>
                <OolaInput
                  id="template-category"
                  required
                  maxLength={60}
                  value={form.category}
                  onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                />
              </OolaFormField>
            </div>

            <OolaFormField label="Description" htmlFor="template-description">
              <OolaTextarea
                id="template-description"
                maxLength={1500}
                rows={3}
                value={form.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              />
            </OolaFormField>

            <fieldset className="field template-region-field">
              <legend>Page regions</legend>
              <div className="region-options">
                {regionNames.map(([key, label]) => (
                  <OolaCheckbox
                    key={key}
                    className="region-option"
                    label={label}
                    checked={form.regions.includes(key)}
                    disabled={key === "content"}
                    onChange={() => toggleRegion(key)}
                  />
                ))}
              </div>
            </fieldset>

            <div className="project-card-actions">
              <OolaButton
                variant="primary"
                type="submit"
                loading={saving}
                disabled={saving || !form.name.trim() || !form.regions.includes("content")}
              >
                {saving ? "Saving…" : editing ? "Save template" : "Create template"}
              </OolaButton>
              {editing && (
                <OolaButton variant="secondary" type="button" onClick={cancelEdit}>
                  Cancel edit
                </OolaButton>
              )}
            </div>
          </form>

          <div>
            <div className="field">
              <span>Live layout preview</span>
              <TemplateLayoutPreview
                regions={form.regions}
                size="large"
                label="Current template layout preview"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="template-toolbar">
        <div>
          <h2>Available templates</h2>
          <span className="muted small">{templates.length} templates</span>
        </div>
        <OolaSearch
          className="search-input"
          placeholder="Search templates"
          aria-label="Search templates"
          value={query}
          onChange={setQuery}
          onClear={() => setQuery("")}
        />
      </div>

      {loading ? (
        <section className="panel project-empty" aria-live="polite">Loading templates…</section>
      ) : templates.length === 0 ? (
        <section className="panel project-empty">
          <h2>No templates found</h2>
          <p className="muted">Try another search or create a custom template.</p>
        </section>
      ) : (
        <div className="template-grid">
          {templates.map((template) => (
            <article className="template-card" key={template.id}>
              <div className="template-art">
                <TemplateLayoutPreview
                  regions={template.regions}
                  label={`${template.name} layout preview`}
                />
              </div>
              <div className="template-info">
                <div className="template-meta">
                  <span className="pill">{template.category}</span>
                  {template.is_system && <span className="pill">Built-in</span>}
                </div>
                <h3>{template.name}</h3>
                <p className="muted small">{template.description}</p>
                <span className="muted small">
                  {template.regions.length} regions · {template.regions.map((region) => region.replace("_", " ")).join(", ")}
                </span>
              </div>
              <div className="template-actions">
                <OolaButton variant="outline" type="button" onClick={() => void duplicate(template)}>
                  Duplicate
                </OolaButton>
                {!template.is_system && (
                  <>
                    <OolaButton variant="secondary" type="button" onClick={() => edit(template)}>
                      Edit
                    </OolaButton>
                    <OolaButton variant="danger" type="button" onClick={() => void remove(template)}>
                      Delete
                    </OolaButton>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

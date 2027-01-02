import { useMemo, useState } from "react";
import {
  OolaAlert,
  OolaBadge,
  OolaButton,
  OolaCard,
  OolaDropdown,
  OolaFormField,
  OolaInput,
  OolaSearch,
  OolaStat,
  OolaTabs,
  OolaTextarea,
} from "../../../../components";

const seedTokens = [
  { key: "color-brand-500", label: "Brand 500", layer: "primitive", type: "color", value: "#20c9b0", group: "Color" },
  { key: "color-brand-700", label: "Brand 700", layer: "primitive", type: "color", value: "#0e9e8b", group: "Color" },
  { key: "color-navy-900", label: "Navy 900", layer: "primitive", type: "color", value: "#101b32", group: "Color" },
  { key: "color-text-primary", label: "Text primary", layer: "semantic", type: "color", value: "color-navy-900", group: "Semantic" },
  { key: "surface-page", label: "Page surface", layer: "semantic", type: "color", value: "#f5f7fa", group: "Surface" },
  { key: "radius-card", label: "Card radius", layer: "component", type: "radius", value: "8px", group: "Shape" },
];

type Token = (typeof seedTokens)[number];
type NewToken = { key: string; label: string; layer: string; type: string; value: string };

const layerOptions = [
  { value: "primitive", label: "Primitive" },
  { value: "semantic", label: "Semantic" },
  { value: "component", label: "Component" },
];
const typeOptions = [
  { value: "color", label: "Color" },
  { value: "spacing", label: "Spacing" },
  { value: "radius", label: "Radius" },
  { value: "font_size", label: "Font size" },
  { value: "string", label: "String" },
];
const themeOptions = [
  { value: "light", label: "Light (light)" },
  { value: "dark", label: "Dark (dark)" },
];

export default function DesignTokensPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("light");
  const [tokens, setTokens] = useState<Token[]>(seedTokens);
  const [setName, setSetName] = useState("");
  const [newToken, setNewToken] = useState<NewToken>({
    key: "",
    label: "",
    layer: "primitive",
    type: "color",
    value: "#20c9b0",
  });

  const visible = useMemo(
    () =>
      tokens.filter(
        (token) =>
          (filter === "all" || token.layer === filter) &&
          `${token.key} ${token.label}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [tokens, filter, search],
  );

  const tabs = ["all", "primitive", "semantic", "component"].map((value) => ({
    id: value,
    label: value[0].toUpperCase() + value.slice(1),
  }));

  const addToken = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTokens((current) => [
      ...current,
      { ...newToken, group: "Custom" } as Token,
    ]);
    setNewToken({
      key: "",
      label: "",
      layer: "primitive",
      type: "color",
      value: "#20c9b0",
    });
  };

  return (
    <main className="design-token-page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Foundation</div>
          <h1>Design Token Architecture</h1>
          <p className="lead">
            Manage primitive, semantic and component tokens from one source of truth.
            Preview themes and export framework-independent design resources.
          </p>
        </div>
        <div className="actions">
          <OolaButton variant="secondary" onClick={() => setSetName("CSS export prepared for API integration")}>
            Export CSS
          </OolaButton>
          <OolaButton variant="outline" onClick={() => setSetName("JSON export prepared for API integration")}>
            Export JSON
          </OolaButton>
        </div>
      </div>

      <div className="studio-grid token-layout">
        <aside className="token-sidebar">
          <OolaCard
            className="design-token-card"
            title={<>Token sets <small>(1)</small></>}
          >
            <button className="set-link active" type="button">
              <b>Oola Default</b>
              <span>DEFAULT</span>
              <small>64 tokens</small>
            </button>
            <div className="divider" />
            <h3>New token set</h3>
            <form
              className="stack"
              onSubmit={(event) => {
                event.preventDefault();
                setSetName(`Token set draft: ${setName}`);
              }}
            >
              <OolaFormField label="Name" htmlFor="token-set-name">
                <OolaInput
                  id="token-set-name"
                  placeholder="My Brand"
                  value={setName.startsWith("Token set draft:") ? "" : setName}
                  onChange={(event) => setSetName(event.target.value)}
                />
              </OolaFormField>
              <OolaFormField label="Slug" htmlFor="token-set-slug">
                <OolaInput id="token-set-slug" placeholder="my-brand" />
              </OolaFormField>
              <OolaFormField label="Description" htmlFor="token-set-description">
                <OolaTextarea id="token-set-description" placeholder="Optional description" rows={3} />
              </OolaFormField>
              <OolaButton type="submit">Create token set</OolaButton>
            </form>
          </OolaCard>
        </aside>

        <div className="token-main">
          <div className="stats">
            <OolaStat value={tokens.length === 6 ? "64" : String(tokens.length)} label="Total tokens" />
            <OolaStat value="45" label="Primitive" />
            <OolaStat value="11" label="Semantic" />
            <OolaStat value="2" label="Themes" />
          </div>

          <OolaCard
            className="design-token-card"
            title="Oola Default"
            description="Starter token set for Oola UI projects. · v1"
            actions={<OolaBadge variant="success">ACTIVE</OolaBadge>}
          >
            <div className="divider" />
            <div className="theme-controls">
              <OolaFormField label="Active preview theme" htmlFor="active-preview-theme">
                <OolaDropdown
                  id="active-preview-theme"
                  aria-label="Active preview theme"
                  value={theme}
                  options={themeOptions}
                  onChange={(event) => setTheme(event.target.value)}
                />
              </OolaFormField>
              <div>
                <label>Theme exports</label>
                <div className="actions">
                  <OolaButton variant="outline" onClick={() => setSetName("CSS export prepared")}>
                    Download CSS
                  </OolaButton>
                  <OolaButton variant="outline" onClick={() => setSetName("JSON export prepared")}>
                    Download JSON
                  </OolaButton>
                </div>
              </div>
            </div>
            <div className="divider" />
            <h3>Create theme</h3>
            <div className="form-grid">
              <OolaFormField label="Name" htmlFor="theme-name">
                <OolaInput id="theme-name" placeholder="Brand Dark" />
              </OolaFormField>
              <OolaFormField label="Slug" htmlFor="theme-slug">
                <OolaInput id="theme-slug" placeholder="brand-dark" />
              </OolaFormField>
              <OolaFormField label="Mode" htmlFor="theme-mode">
                <OolaDropdown
                  id="theme-mode"
                  options={[
                    { value: "light", label: "Light" },
                    { value: "dark", label: "Dark" },
                    { value: "custom", label: "Custom" },
                  ]}
                />
              </OolaFormField>
              <OolaFormField label="Description" htmlFor="theme-description">
                <OolaInput id="theme-description" placeholder="Optional" />
              </OolaFormField>
            </div>
            <OolaButton onClick={() => setSetName("Theme creation is ready for the API connection.")}>
              Create theme
            </OolaButton>
          </OolaCard>

          <OolaCard className="design-token-card" title="Add design token">
            <form className="token-form" onSubmit={addToken}>
              <OolaFormField label="Token key" htmlFor="new-token-key">
                <OolaInput
                  id="new-token-key"
                  required
                  value={newToken.key}
                  onChange={(event) => setNewToken({ ...newToken, key: event.target.value })}
                  placeholder="color-brand-600"
                />
              </OolaFormField>
              <OolaFormField label="Label" htmlFor="new-token-label">
                <OolaInput
                  id="new-token-label"
                  required
                  value={newToken.label}
                  onChange={(event) => setNewToken({ ...newToken, label: event.target.value })}
                  placeholder="Brand 600"
                />
              </OolaFormField>
              <OolaFormField label="Layer" htmlFor="new-token-layer">
                <OolaDropdown
                  id="new-token-layer"
                  value={newToken.layer}
                  options={layerOptions}
                  onChange={(event) => setNewToken({ ...newToken, layer: event.target.value })}
                />
              </OolaFormField>
              <OolaFormField label="Type" htmlFor="new-token-type">
                <OolaDropdown
                  id="new-token-type"
                  value={newToken.type}
                  options={typeOptions}
                  onChange={(event) => setNewToken({ ...newToken, type: event.target.value })}
                />
              </OolaFormField>
              <OolaFormField label="Value" htmlFor="new-token-value">
                <OolaInput
                  id="new-token-value"
                  value={newToken.value}
                  onChange={(event) => setNewToken({ ...newToken, value: event.target.value })}
                />
              </OolaFormField>
              <OolaButton type="submit">Add token</OolaButton>
            </form>
          </OolaCard>

          <OolaCard
            className="design-token-card"
            title="Token catalogue"
            actions={<span className="muted small">One canonical token set · three layers</span>}
          >
            <div className="token-catalogue-toolbar">
              <OolaTabs
                tabs={tabs}
                value={filter}
                onChange={setFilter}
                ariaLabel="Filter tokens by layer"
                variant="boxed"
              />
              <OolaSearch
                className="search-input"
                aria-label="Search token key or label"
                placeholder="Search token key or label…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onClear={() => setSearch("")}
              />
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Token</th>
                    <th>Layer</th>
                    <th>Type</th>
                    <th>Value / reference</th>
                    <th>Group</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((token) => (
                    <tr key={token.key}>
                      <td>
                        <b>{token.label}</b>
                        <br />
                        <code>{token.key}</code>
                      </td>
                      <td><OolaBadge variant="info" size="sm">{token.layer}</OolaBadge></td>
                      <td>{token.type}</td>
                      <td>
                        {token.type === "color" && token.value.startsWith("#") && (
                          <i className="swatch" style={{ background: token.value }} />
                        )}
                        <code>{token.value}</code>
                      </td>
                      <td>{token.group}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!visible.length && (
                <p className="muted token-empty">No tokens match your search.</p>
              )}
            </div>
          </OolaCard>
          {setName && !setName.startsWith("Token set draft:") && (
            <OolaAlert variant="info" className="form-notice">
              {setName}
            </OolaAlert>
          )}
        </div>
      </div>
    </main>
  );
}

import { useMemo, useState } from "react";
import { OolaButton, OolaInput, OolaTextarea, OolaCheckbox, OolaRadio, OolaSwitch, OolaCard, OolaAlert, OolaBadge, OolaProgress, OolaDate, OolaTime, OolaNumberInput, OolaSearch, OolaSegmentedControl, OolaCombobox, OolaMultiSelect, OolaChipInput, OolaRangeSlider, OolaFileUpload, OolaOtpInput, OolaPasswordInput } from "../../../components";
import { CONTROL_CATALOG, CONTROL_GROUPS } from "./pages/control-catalog";

export default function ControlsLibraryPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const [sampleText, setSampleText] = useState("Oola UI Studio");
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(false);
  const [progress, setProgress] = useState(65);
  const [segment, setSegment] = useState("React");
  const [otp, setOtp] = useState("");
  const [platforms, setPlatforms] = useState<string[]>(["web"]);
  const [chips, setChips] = useState<string[]>(["Design", "Reusable"]);
  const filtered = useMemo(() => CONTROL_CATALOG.filter((item) =>
    (group === "All" || item.group === group) &&
    (!query || `${item.label} ${item.group} ${item.hint}`.toLowerCase().includes(query.toLowerCase()))
  ), [group, query]);

  return <div className="page-container controls-library-page">
    <header className="page-heading">
      <div><p className="eyebrow">DESIGN SYSTEM</p><h1>Controls Library</h1><p>Explore reusable Oola UI components and test interactive controls.</p></div>
      <span className="oola-badge">{CONTROL_CATALOG.length} designer components</span>
    </header>
    <OolaAlert variant="info" title="Shared component foundation">The Designer toolbox and this library use the same control catalogue. Interactive samples below use the shipped Oola UI components.</OolaAlert>
    <OolaCard title="Interactive playground" description="Change values to preview component behaviour.">
      <div className="controls-playground-grid">
        <label>Text input <OolaInput value={sampleText} onChange={(e) => setSampleText(e.target.value)} /></label>
        <label>Textarea <OolaTextarea rows={2} defaultValue="Reusable, accessible UI controls." /></label>
        <label>Password <OolaPasswordInput placeholder="Enter password" /></label>
        <label>One-time password <OolaOtpInput value={otp} onChange={setOtp} length={6} /></label>
        <label>Date <OolaDate /></label>
        <label>Time <OolaTime /></label>
        <label>Number <OolaNumberInput defaultValue={12} min={0} max={100} /></label>
        <label>Search <OolaSearch placeholder="Search components" /></label>
        <label>Combobox <OolaCombobox options={[{label:"React",value:"react"},{label:"Vue",value:"vue"},{label:"Angular",value:"angular"}]} /></label>
        <label>Multi-select <OolaMultiSelect value={platforms} onChange={setPlatforms} options={[{label:"Web",value:"web"},{label:"Mobile",value:"mobile"},{label:"Desktop",value:"desktop"}]} /></label>
        <label>Chips <OolaChipInput value={chips} onChange={setChips} /></label>
        <label>File upload <OolaFileUpload /></label>
        <div><span className="controls-sample-label">Checkbox</span><OolaCheckbox checked={checked} onChange={(e) => setChecked(e.target.checked)} label="Enable option" /></div>
        <div><span className="controls-sample-label">Radio</span><OolaRadio name="sample-radio" defaultChecked label="Option A" /></div>
        <div><span className="controls-sample-label">Switch</span><OolaSwitch checked={enabled} onChange={(e) => setEnabled(e.target.checked)} label="Live preview" /></div>
        <label>Range <OolaRangeSlider min={0} max={100} value={progress} onChange={(event) => setProgress(Number(event.target.value))} /></label>
        <label>Segmented control <OolaSegmentedControl value={segment} onChange={setSegment} options={[{label:"React",value:"React"},{label:"Vue",value:"Vue"},{label:"Angular",value:"Angular"}]} /></label>
      </div>
      <div className="controls-playground-actions"><OolaButton onClick={() => setSampleText("Oola UI Studio")}>Reset text</OolaButton><OolaBadge variant="success">Interactive</OolaBadge><OolaProgress value={progress} /></div>
    </OolaCard>
    <section className="controls-catalog-section">
      <div className="controls-catalog-toolbar">
        <label>Find a component <OolaInput aria-label="Find a component" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or purpose" /></label>
        <div className="controls-category-filters" aria-label="Component categories">
          {["All", ...CONTROL_GROUPS].map((item) => <OolaButton key={item} size="sm" variant={group === item ? "primary" : "outline"} onClick={() => setGroup(item)}>{item}</OolaButton>)}
        </div>
      </div>
      <p className="controls-result-count" aria-live="polite">{filtered.length} components</p>
      <div className="controls-catalog-grid">
        {filtered.map((item) => <article className="controls-catalog-item" key={item.type}>
          <span className="controls-catalog-icon" aria-hidden="true">{item.icon}</span>
          <div><h2>{item.label}</h2><p>{item.hint}</p><small>{item.group}</small></div>
        </article>)}
      </div>
      {filtered.length === 0 && <p role="status">No components match your search.</p>}
    </section>
  </div>;
}

interface ExplorerControl {
  id: number;
  type: string;
  name: string;
}

interface DesignerProjectExplorerProps {
  pageName: string;
  controls: ExplorerControl[];
  selectedId: number | null;
  onPageNameChange: (value: string) => void;
  onSelect: (id: number) => void;
  getToolIcon: (type: string) => string;
}

export function DesignerProjectExplorer({
  pageName,
  controls,
  selectedId,
  onPageNameChange,
  onSelect,
  getToolIcon,
}: DesignerProjectExplorerProps) {
  return (
    <div className="ide-explorer">
      <div className="ide-tree-title">
        ▾ PAGES{" "}
        <button type="button" onClick={() => onPageNameChange("New page")}>
          ＋
        </button>
      </div>
      <div className="ide-tree-item active">
        <span aria-hidden="true">▣</span>
        <span>{pageName || "Untitled page"}</span>
      </div>
      <div className="ide-tree-title">▾ COMPONENTS ({controls.length})</div>
      {controls.length === 0 ? (
        <p className="ide-muted">No components yet.</p>
      ) : (
        controls.map((control) => (
          <button
            type="button"
            key={control.id}
            className={`ide-tree-item ${selectedId === control.id ? "active" : ""}`}
            onClick={() => onSelect(control.id)}
          >
            <span>{getToolIcon(control.type)}</span>
            {control.name}
          </button>
        ))
      )}
    </div>
  );
}

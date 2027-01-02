import type { DragEvent } from "react";

export interface DesignerToolboxItem<T extends string = string> {
  type: T;
  label: string;
  icon: string;
  group: string;
  hint: string;
}

interface DesignerToolboxProps<T extends string> {
  tools: DesignerToolboxItem<T>[];
  totalCount: number;
  groups: string[];
  activeGroup: string;
  search: string;
  onSearchChange: (value: string) => void;
  onGroupChange: (value: string) => void;
  onAdd: (type: T) => void;
  onHide: () => void;
}

export function DesignerToolbox<T extends string>({
  tools,
  totalCount,
  groups,
  activeGroup,
  search,
  onSearchChange,
  onGroupChange,
  onAdd,
  onHide,
}: DesignerToolboxProps<T>) {
  return (
    <aside className="ide-panel ide-toolbox-panel">
      <div className="ide-panel-heading">
        <div>
          <b>Toolbox</b>
          <small>Drag or click to add</small>
        </div>
        <button type="button" onClick={onHide} aria-label="Hide toolbox">
          ‹
        </button>
      </div>
      <label className="ide-search">
        <span>⌕</span>
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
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
              onClick={() => onGroupChange(group)}
            >
              {group}
            </button>
          ))}
        </div>
      )}
      <div className="ide-tool-grid">
        {tools.length ? (
          tools.map((tool) => (
            <button
              key={tool.type}
              type="button"
              className="ide-tool"
              draggable
              onDragStart={(event: DragEvent<HTMLButtonElement>) => {
                event.dataTransfer.setData("application/oola-control", tool.type);
                event.dataTransfer.effectAllowed = "copy";
              }}
              onClick={() => onAdd(tool.type)}
              title={tool.hint}
            >
              <span>{tool.icon}</span>
              <small>{tool.label}</small>
            </button>
          ))
        ) : (
          <p className="ide-muted">
            No matching controls. Custom controls can be registered in the component registry.
          </p>
        )}
      </div>
      <div className="ide-panel-foot">
        <span>✦</span> Visual component library <small>{totalCount} components</small>
      </div>
    </aside>
  );
}

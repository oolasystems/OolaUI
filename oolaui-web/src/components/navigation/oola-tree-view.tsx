import { useState, type ReactNode } from "react";

export interface OolaTreeNode {
  id: string;
  label: ReactNode;
  children?: OolaTreeNode[];
  disabled?: boolean;
}

export interface OolaTreeViewProps {
  nodes: OolaTreeNode[];
  selectedId?: string;
  defaultExpandedIds?: string[];
  onSelect?: (node: OolaTreeNode) => void;
  ariaLabel?: string;
  className?: string;
}

interface OolaTreeBranchProps {
  nodes: OolaTreeNode[];
  selectedId?: string;
  expandedIds: Set<string>;
  onToggle: (id: string) => void;
  onSelect?: (node: OolaTreeNode) => void;
  level: number;
}

function OolaTreeBranch({
  nodes,
  selectedId,
  expandedIds,
  onToggle,
  onSelect,
  level,
}: OolaTreeBranchProps) {
  return (
    <ul className="oola-tree__list" role={level === 0 ? "group" : "group"}>
      {nodes.map((node) => {
        const hasChildren = Boolean(node.children?.length);
        const expanded = expandedIds.has(node.id);
        const selected = selectedId === node.id;

        return (
          <li className="oola-tree__item" role="treeitem" key={node.id}
            aria-selected={selected}
            aria-expanded={hasChildren ? expanded : undefined}
            aria-disabled={node.disabled || undefined}
          >
            <div className={`oola-tree__row${selected ? " is-selected" : ""}`}>
              {hasChildren ? (
                <button
                  type="button"
                  className="oola-tree__toggle"
                  aria-label={`${expanded ? "Collapse" : "Expand"} ${String(node.label)}`}
                  onClick={() => onToggle(node.id)}
                  disabled={node.disabled}
                >
                  {expanded ? "−" : "+"}
                </button>
              ) : (
                <span className="oola-tree__spacer" aria-hidden="true" />
              )}
              <button
                type="button"
                className="oola-tree__label"
                onClick={() => onSelect?.(node)}
                disabled={node.disabled}
                tabIndex={selected ? 0 : -1}
              >
                {node.label}
              </button>
            </div>
            {hasChildren && expanded && (
              <OolaTreeBranch
                nodes={node.children ?? []}
                selectedId={selectedId}
                expandedIds={expandedIds}
                onToggle={onToggle}
                onSelect={onSelect}
                level={level + 1}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function OolaTreeView({
  nodes,
  selectedId,
  defaultExpandedIds = [],
  onSelect,
  ariaLabel = "Tree",
  className = "",
}: OolaTreeViewProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(defaultExpandedIds),
  );

  const toggle = (id: string) => {
    setExpandedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      className={`oola-tree ${className}`.trim()}
      role="tree"
      aria-label={ariaLabel}
    >
      <OolaTreeBranch
        nodes={nodes}
        selectedId={selectedId}
        expandedIds={expandedIds}
        onToggle={toggle}
        onSelect={onSelect}
        level={0}
      />
    </div>
  );
}

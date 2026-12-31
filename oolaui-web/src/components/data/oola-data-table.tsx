import type { ReactNode } from "react";

export interface OolaDataTableColumn<T> {
  key: string;
  header: ReactNode;
  render?: (row: T, index: number) => ReactNode;
  accessor?: (row: T) => ReactNode;
  className?: string;
  headerClassName?: string;
  sortable?: boolean;
}

export type OolaSortDirection = "asc" | "desc";

export interface OolaDataTableProps<T> {
  columns: OolaDataTableColumn<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string | number;
  loading?: boolean;
  emptyMessage?: string;
  error?: ReactNode;
  caption?: string;
  className?: string;
  onRowClick?: (row: T) => void;
  /** When supplied, only these column keys are rendered. */
  visibleColumnKeys?: string[];
  sortKey?: string;
  sortDirection?: OolaSortDirection;
  onSortChange?: (key: string, direction: OolaSortDirection) => void;
  selectedRowKeys?: Array<string | number>;
  onSelectionChange?: (keys: Array<string | number>) => void;
  selectionLabel?: string;
}

export function OolaDataTable<T>({
  columns,
  data,
  getRowKey,
  loading = false,
  emptyMessage = "No records found.",
  error,
  caption,
  className = "",
  onRowClick,
  visibleColumnKeys,
  sortKey,
  sortDirection = "asc",
  onSortChange,
  selectedRowKeys = [],
  onSelectionChange,
  selectionLabel = "Select row",
}: OolaDataTableProps<T>) {
  const displayedColumns = visibleColumnKeys
    ? columns.filter((column) => visibleColumnKeys.includes(column.key))
    : columns;
  const selectable = Boolean(onSelectionChange);
  const allSelected =
    data.length > 0 && data.every((row, index) => selectedRowKeys.includes(getRowKey(row, index)));
  const someSelected = data.some((row, index) => selectedRowKeys.includes(getRowKey(row, index)));

  const renderCell = (row: T, column: OolaDataTableColumn<T>, index: number) => {
    if (column.render) return column.render(row, index);
    if (column.accessor) return column.accessor(row);
    const record = row as unknown as Record<string, unknown>;
    const value = record[column.key];
    return value == null ? "" : String(value);
  };

  const toggleAll = () => {
    if (!onSelectionChange) return;
    const pageKeys = data.map((row, index) => getRowKey(row, index));
    onSelectionChange(
      allSelected
        ? selectedRowKeys.filter((key) => !pageKeys.includes(key))
        : Array.from(new Set([...selectedRowKeys, ...pageKeys])),
    );
  };

  const toggleRow = (key: string | number) => {
    if (!onSelectionChange) return;
    onSelectionChange(
      selectedRowKeys.includes(key)
        ? selectedRowKeys.filter((item) => item !== key)
        : [...selectedRowKeys, key],
    );
  };

  const requestSort = (key: string) => {
    if (!onSortChange) return;
    onSortChange(key, sortKey === key && sortDirection === "asc" ? "desc" : "asc");
  };

  return (
    <div className={`oola-data-table-wrap ${className}`.trim()}>
      {error ? (
        <div className="oola-data-table__message" role="alert">{error}</div>
      ) : (
        <table className="oola-data-table">
          {caption && <caption>{caption}</caption>}
          <thead>
            <tr>
              {selectable && (
                <th className="oola-data-table__selection-cell">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(element) => {
                      if (element) element.indeterminate = someSelected && !allSelected;
                    }}
                    onChange={toggleAll}
                    aria-label="Select all rows on this page"
                  />
                </th>
              )}
              {displayedColumns.map((column) => {
                const active = sortKey === column.key;
                return (
                  <th
                    key={column.key}
                    className={column.headerClassName}
                    scope="col"
                    aria-sort={active ? (sortDirection === "asc" ? "ascending" : "descending") : undefined}
                  >
                    {column.sortable && onSortChange ? (
                      <button
                        type="button"
                        className="oola-data-table__sort"
                        onClick={() => requestSort(column.key)}
                      >
                        {column.header}
                        <span aria-hidden="true">{active ? (sortDirection === "asc" ? " ↑" : " ↓") : " ↕"}</span>
                      </button>
                    ) : column.header}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={displayedColumns.length + Number(selectable)}><div className="oola-data-table__message" role="status">Loading…</div></td></tr>
            ) : data.length === 0 ? (
              <tr><td colSpan={displayedColumns.length + Number(selectable)}><div className="oola-data-table__message">{emptyMessage}</div></td></tr>
            ) : (
              data.map((row, index) => {
                const rowKey = getRowKey(row, index);
                const checked = selectedRowKeys.includes(rowKey);
                return (
                  <tr
                    key={rowKey}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={[
                      onRowClick ? "oola-data-table__row-clickable" : "",
                      checked ? "oola-data-table__row-selected" : "",
                    ].filter(Boolean).join(" ") || undefined}
                  >
                    {selectable && (
                      <td className="oola-data-table__selection-cell">
                        <input
                          type="checkbox"
                          checked={checked}
                          onClick={(event) => event.stopPropagation()}
                          onChange={() => toggleRow(rowKey)}
                          aria-label={`${selectionLabel} ${String(rowKey)}`}
                        />
                      </td>
                    )}
                    {displayedColumns.map((column) => (
                      <td key={column.key} className={column.className}>{renderCell(row, column, index)}</td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

import React from 'react';
import { Search, Filter, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';

interface DataTableProps {
  title: string;
  description?: string;
  columns: { key: string; label: string; render?: (row: any) => React.ReactNode }[];
  data: any[];
  isLoading?: boolean;
  actions?: React.ReactNode;
  onSearch?: (term: string) => void;
  searchPlaceholder?: string;
  filters?: React.ReactNode;
  pagination?: {
    page: number;
    pages: number;
    total: number;
    onPageChange: (page: number) => void;
  };
}

export const DataTable: React.FC<DataTableProps> = ({
  title,
  description,
  columns,
  data,
  isLoading,
  actions,
  onSearch,
  searchPlaceholder = 'Search...',
  filters,
  pagination,
}) => {
  return (
    <div className="bg-bg-card shadow-sm border border-border-light rounded-2xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border-light sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-heading font-semibold leading-6 text-text-primary">{title}</h2>
          {description && <p className="mt-1 text-sm text-text-secondary">{description}</p>}
        </div>
        {actions && <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">{actions}</div>}
      </div>

      {/* Toolbar */}
      {(onSearch || filters) && (
        <div className="p-4 border-b border-border-light flex flex-col sm:flex-row sm:items-center gap-4 bg-bg-secondary/50">
          {onSearch && (
            <div className="relative flex-1 max-w-md">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-text-muted" aria-hidden="true" />
              </div>
              <input
                type="text"
                onChange={(e) => onSearch(e.target.value)}
                className="block w-full rounded-md border-0 py-1.5 pl-10 pr-3 text-text-primary ring-1 ring-inset ring-border-medium placeholder:text-text-muted focus:ring-2 focus:ring-inset focus:ring-accent-gold sm:text-sm sm:leading-6"
                placeholder={searchPlaceholder}
              />
            </div>
          )}
          {filters && <div className="flex items-center gap-2">{filters}</div>}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border-light">
          <thead className="bg-bg-secondary">
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={col.key || idx}
                  scope="col"
                  className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-text-secondary sm:pl-6 uppercase tracking-wider"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light bg-bg-card">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center">
                  <Loader2 className="mx-auto h-8 w-8 animate-spin text-accent-gold" />
                  <p className="mt-2 text-sm text-text-muted">Loading data...</p>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center">
                  <p className="text-sm text-text-muted">No records found.</p>
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr key={row._id || row.id || rowIndex} className="hover:bg-bg-secondary transition-colors">
                  {columns.map((col, colIndex) => (
                    <td
                      key={`${row._id || rowIndex}-${col.key || colIndex}`}
                      className={`whitespace-nowrap py-4 pr-3 text-sm text-text-secondary ${
                        colIndex === 0 ? 'pl-4 sm:pl-6 font-medium text-text-primary' : ''
                      }`}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex items-center justify-between border-t border-border-light bg-bg-card px-4 py-3 sm:px-6">
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-text-secondary">
                Showing page <span className="font-medium">{pagination.page}</span> of{' '}
                <span className="font-medium">{pagination.pages}</span> (
                <span className="font-medium">{pagination.total}</span> total results)
              </p>
            </div>
            <div>
              <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                <button
                  onClick={() => pagination.onPageChange(Math.max(1, pagination.page - 1))}
                  disabled={pagination.page === 1}
                  className="relative inline-flex items-center rounded-l-md px-2 py-2 text-text-muted ring-1 ring-inset ring-border-medium hover:bg-bg-secondary focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  onClick={() => pagination.onPageChange(Math.min(pagination.pages, pagination.page + 1))}
                  disabled={pagination.page === pagination.pages}
                  className="relative inline-flex items-center rounded-r-md px-2 py-2 text-text-muted ring-1 ring-inset ring-border-medium hover:bg-bg-secondary focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span className="sr-only">Next</span>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

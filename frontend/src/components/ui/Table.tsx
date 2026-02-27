import { type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

export interface TableProps { children: ReactNode; className?: string; }
export interface TableHeaderProps { children: ReactNode; className?: string; }
export interface TableBodyProps { children: ReactNode; className?: string; }
export interface TableRowProps { children: ReactNode; className?: string; onClick?: () => void; }
export interface TableCellProps { children: ReactNode; className?: string; header?: boolean; }
export interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  itemsPerPage?: number;
}

export function Table({ children, className }: TableProps) {
  return (
    <div className={clsx('overflow-x-auto', className)}>
      <table className="w-full min-w-[640px]">{children}</table>
    </div>
  );
}

export function TableHeader({ children, className }: TableHeaderProps) {
  return (
    <thead className={clsx('border-b border-gray-200', className)}>
      <tr>{children}</tr>
    </thead>
  );
}

export function TableBody({ children, className }: TableBodyProps) {
  return <tbody className={clsx('divide-y divide-gray-100', className)}>{children}</tbody>;
}

export function TableRow({ children, className, onClick }: TableRowProps) {
  return (
    <tr
      onClick={onClick}
      className={clsx(
        'transition-colors',
        onClick && 'cursor-pointer hover:bg-gray-50/80',
        className
      )}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className, header }: TableCellProps) {
  if (header) {
    return (
      <th className={clsx('px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider', className)}>
        {children}
      </th>
    );
  }
  return (
    <td className={clsx('px-4 py-3 text-xs sm:text-sm text-gray-700', className)}>
      {children}
    </td>
  );
}

export function TablePagination({ currentPage, totalPages, onPageChange, totalItems, itemsPerPage }: TablePaginationProps) {
  if (totalPages <= 1) return null;

  const start = totalItems ? (currentPage - 1) * (itemsPerPage ?? 10) + 1 : 0;
  const end = totalItems ? Math.min(currentPage * (itemsPerPage ?? 10), totalItems) : 0;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-4 py-3 border-t border-gray-200">
      {totalItems ? (
        <span className="text-sm text-gray-500">
          {start}–{end} de {totalItems}
        </span>
      ) : (
        <span className="text-sm text-gray-500">
          Página {currentPage} de {totalPages}
        </span>
      )}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="size-4" />
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
          .map((p, idx, arr) => {
            const prev = arr[idx - 1];
            const showEllipsis = prev !== undefined && p - prev > 1;
            return (
              <span key={p} className="flex items-center">
                {showEllipsis && <span className="px-1 text-gray-400">…</span>}
                <button
                  type="button"
                  onClick={() => onPageChange(p)}
                  className={clsx(
                    'min-w-[32px] h-8 px-2 rounded-md text-sm font-medium transition-colors',
                    p === currentPage
                      ? 'bg-[#1E63D6] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  {p}
                </button>
              </span>
            );
          })}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

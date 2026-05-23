import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ITEMS_PER_PAGE_OPTIONS } from '../../data/geocodingMock.ts'

type GeoCodingPaginationProps = {
  page: number
  totalPages: number
  pageSize: number
  totalItems: number
  rangeStart: number
  rangeEnd: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

export default function GeoCodingPagination({
  page,
  totalPages,
  pageSize,
  totalItems,
  rangeStart,
  rangeEnd,
  onPageChange,
  onPageSizeChange,
}: GeoCodingPaginationProps) {
  return (
    <div className="flex flex-col gap-3 border-t border-secondary-200 px-4 py-3 text-xs text-ink-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <span>Items per page:</span>
        <select
          value={String(pageSize)}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="rounded border border-secondary-200 bg-surface px-2 py-1 text-xs text-ink"
        >
          {ITEMS_PER_PAGE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
      <span>
        {rangeStart}-{rangeEnd} of {totalItems} items
      </span>
      <div className="flex items-center gap-2">
        <span>
          {page} of {totalPages} pages
        </span>
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded border border-secondary-200 p-1 disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="rounded border border-secondary-200 p-1 disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

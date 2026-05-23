import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GEO_POINT_ROWS, POINT_LEVEL_SORT } from '../../data/geocodingMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'
import GeoCodingPagination from './GeoCodingPagination.tsx'

export default function GeoCodingPointLevelTab() {
  const [sortBy, setSortBy] = useState<string>(POINT_LEVEL_SORT[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(50)

  const filtered = useMemo(() => {
    let list = [...GEO_POINT_ROWS]
    const q = searchQuery.trim().toLowerCase()

    if (q) {
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.pointId.includes(q) ||
          r.subtitle.toLowerCase().includes(q),
      )
    }

    const ratio = (r: (typeof list)[0]) =>
      r.totalServices === 0 ? 0 : r.geocoded / r.totalServices

    if (sortBy.includes('Low to high')) {
      list.sort((a, b) => ratio(a) - ratio(b))
    } else {
      list.sort((a, b) => ratio(b) - ratio(a))
    }

    return list
  }, [searchQuery, sortBy])

  const totalItems = filtered.length || 81
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)
  const rangeStart = pageRows.length === 0 ? 0 : (safePage - 1) * pageSize + 1
  const rangeEnd = Math.min(safePage * pageSize, totalItems)

  return (
    <div>
      <div className="flex flex-col gap-3 border-b border-secondary-100 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center">
        <FilterDropdown
          prefixLabel="Sort"
          value={sortBy.replace('Sort: ', '')}
          options={POINT_LEVEL_SORT.map((s) => s.replace('Sort: ', ''))}
          onChange={(v) => {
            setSortBy(`Sort: ${v}`)
            setPage(1)
          }}
          variant="sort"
          className="w-full sm:w-auto"
        />
        <div className="relative min-w-0 w-full sm:ml-auto sm:max-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setPage(1)
            }}
            placeholder="Search"
            className="h-9 w-full rounded border border-secondary-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
              <th className="px-4 py-3">Boarding/Dropping points</th>
              <th className="px-4 py-3">Services (Geocoded/total)</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40"
              >
                <td className="px-4 py-3.5">
                  <p className="font-medium text-ink">
                    {row.pointId}, {row.name}
                  </p>
                  <p className="text-xs text-ink-muted">{row.subtitle}</p>
                </td>
                <td className="px-4 py-3.5 text-ink">
                  {row.geocoded}/{row.totalServices}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    View all services
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-secondary-100 lg:hidden">
        {pageRows.map((row) => (
          <li key={row.id} className="space-y-3 px-4 py-4">
            <div>
              <p className="font-medium text-ink">
                {row.pointId}, {row.name}
              </p>
              <p className="text-xs text-ink-muted">{row.subtitle}</p>
            </div>
            <p className="text-sm text-ink">
              Services: {row.geocoded}/{row.totalServices} geocoded
            </p>
            <button
              type="button"
              className="w-full rounded-md border border-primary py-2 text-sm font-semibold text-primary hover:bg-primary-50 sm:w-auto sm:border-0 sm:py-0 sm:hover:underline"
            >
              View all services
            </button>
          </li>
        ))}
      </ul>

      <GeoCodingPagination
        page={safePage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={totalItems}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1)
        }}
      />
    </div>
  )
}

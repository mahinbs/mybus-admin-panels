import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GEO_SERVICE_ROWS,
  SERVICE_LEVEL_SORT,
  type GeoServiceRow,
} from '../../data/geocodingMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'
import GeoCodingPagination from './GeoCodingPagination.tsx'

export default function GeoCodingServiceLevelTab() {
  const [sortBy, setSortBy] = useState<string>(SERVICE_LEVEL_SORT[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [lowDetectionOnly, setLowDetectionOnly] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const filtered = useMemo(() => {
    let list = [...GEO_SERVICE_ROWS]
    const q = searchQuery.trim().toLowerCase()

    if (lowDetectionOnly) {
      list = list.filter((r) => r.lowDetectionOnly || r.lowDetectionCount > 0)
    }
    if (q) {
      list = list.filter(
        (r) =>
          r.route.toLowerCase().includes(q) ||
          r.routeCode.toLowerCase().includes(q) ||
          r.time.toLowerCase().includes(q),
      )
    }

    if (sortBy.includes('High to low pax')) {
      list.sort((a, b) => b.paxImpacted - a.paxImpacted)
    } else if (sortBy.includes('Low to high pax')) {
      list.sort((a, b) => a.paxImpacted - b.paxImpacted)
    } else if (sortBy.includes('High low detection')) {
      list.sort((a, b) => b.lowDetectionPercent - a.lowDetectionPercent)
    }

    return list
  }, [searchQuery, sortBy, lowDetectionOnly])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)
  const rangeStart = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1
  const rangeEnd = Math.min(safePage * pageSize, filtered.length)

  return (
    <div>
      <div className="flex flex-col gap-3 border-b border-secondary-100 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          onClick={() => {
            setLowDetectionOnly((v) => !v)
            setPage(1)
          }}
          className={`w-full rounded-full border px-3 py-1.5 text-xs font-medium transition sm:w-auto ${
            lowDetectionOnly
              ? 'border-warning bg-warning-light text-warning'
              : 'border-secondary-200 bg-surface text-ink hover:border-warning'
          }`}
        >
          Low detection
        </button>
        <FilterDropdown
          prefixLabel="Sort"
          value={sortBy.replace('Sort: ', '')}
          options={SERVICE_LEVEL_SORT.map((s) => s.replace('Sort: ', ''))}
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
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead>
            <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
              <th className="px-4 py-3">Services</th>
              <th className="px-4 py-3">BP &amp; DP (Not geocoded/total)</th>
              <th className="px-4 py-3">Low detection</th>
              <th className="px-4 py-3">Alert</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-ink-muted">
                  No services match your filters.
                </td>
              </tr>
            ) : (
              pageRows.map((row) => <ServiceRow key={row.id} row={row} />)
            )}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden">
        {pageRows.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-ink-muted">
            No services match your filters.
          </p>
        ) : (
          <ul className="divide-y divide-secondary-100">
            {pageRows.map((row) => (
              <ServiceRowCard key={row.id} row={row} />
            ))}
          </ul>
        )}
      </div>

      <GeoCodingPagination
        page={safePage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filtered.length}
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

function ServiceRow({ row }: { row: GeoServiceRow }) {
  const notPct =
    row.totalBpDp === 0 ? 0 : Math.round((row.notGeocoded / row.totalBpDp) * 100)

  return (
    <tr className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40">
      <td className="px-4 py-3.5">
        <p className="font-medium text-ink">
          {row.time}, {row.route}
        </p>
        <p className="text-xs text-ink-muted">{row.routeCode}</p>
      </td>
      <td className="px-4 py-3.5 text-ink">
        {row.notGeocoded}/{row.totalBpDp} ({notPct}%)
      </td>
      <td className="px-4 py-3.5 text-ink">
        {row.lowDetectionCount} ({row.lowDetectionPercent}%)
      </td>
      <td className="px-4 py-3.5 text-xs font-medium text-warning">{row.alert}</td>
      <td className="px-4 py-3.5 text-right">
        <Link
          to={`/tracking/geo-coding/services/${row.id}`}
          className="text-sm font-medium text-primary hover:underline"
        >
          View/Add location
        </Link>
      </td>
    </tr>
  )
}

function ServiceRowCard({ row }: { row: GeoServiceRow }) {
  const notPct =
    row.totalBpDp === 0 ? 0 : Math.round((row.notGeocoded / row.totalBpDp) * 100)

  return (
    <li className="space-y-3 px-4 py-4">
      <div>
        <p className="font-medium text-ink">
          {row.time}, {row.route}
        </p>
        <p className="mt-0.5 break-all text-xs text-ink-muted">{row.routeCode}</p>
      </div>
      <dl className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <dt className="text-ink-muted">BP &amp; DP</dt>
          <dd className="mt-0.5 font-medium text-ink">
            {row.notGeocoded}/{row.totalBpDp} ({notPct}%)
          </dd>
        </div>
        <div>
          <dt className="text-ink-muted">Low detection</dt>
          <dd className="mt-0.5 font-medium text-ink">
            {row.lowDetectionCount} ({row.lowDetectionPercent}%)
          </dd>
        </div>
      </dl>
      <p className="text-xs font-medium text-warning">{row.alert}</p>
      <Link
        to={`/tracking/geo-coding/services/${row.id}`}
        className="inline-flex w-full items-center justify-center rounded-md border border-primary py-2 text-sm font-semibold text-primary hover:bg-primary-50 sm:w-auto sm:border-0 sm:py-0 sm:hover:underline"
      >
        View/Add location
      </Link>
    </li>
  )
}

import { useMemo, useState } from 'react'
import { findRoutesForSearch, type RouteSearchResult } from '../../data/inventoryHealthCheckMock.ts'

function formatTodayDdMmYyyy() {
  const d = new Date()
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

export default function SearchRouteTab() {
  const [source, setSource] = useState('')
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState(formatTodayDdMmYyyy())
  const [includeViaRoutes, setIncludeViaRoutes] = useState(true)
  const [searched, setSearched] = useState(false)
  const [triggeredId, setTriggeredId] = useState<string | null>(null)

  const canSearch = source.trim().length > 0 && destination.trim().length > 0

  const results = useMemo(() => {
    if (!searched) return []
    return findRoutesForSearch(source, destination, includeViaRoutes).map((r) => ({
      ...r,
      date,
    }))
  }, [searched, source, destination, includeViaRoutes, date])

  const handleSearch = () => {
    setSearched(true)
    setTriggeredId(null)
  }

  return (
    <div className="px-4 py-6 lg:px-6">
      <div className="rounded-md border border-secondary-200 bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end">
          <div className="grid w-full gap-4 sm:grid-cols-2 lg:flex lg:flex-1 lg:flex-wrap lg:items-end lg:gap-4">
            <div className="min-w-0 flex-1 sm:max-w-[200px]">
              <input
                type="text"
                value={source}
                onChange={(e) => {
                  setSource(e.target.value)
                  setSearched(false)
                }}
                placeholder="Source"
                aria-label="Source"
                className="h-10 w-full rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="min-w-0 flex-1 sm:max-w-[200px]">
              <input
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value)
                  setSearched(false)
                }}
                placeholder="Destination"
                aria-label="Destination"
                className="h-10 w-full rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="min-w-0 flex-1 sm:max-w-[160px]">
              <label htmlFor="irhc-date" className="mb-1.5 block text-sm font-semibold text-ink">
                Date
              </label>
              <input
                id="irhc-date"
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="DD/MM/YYYY"
                className="h-10 w-full rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <button
              type="button"
              disabled={!canSearch}
              onClick={handleSearch}
              className="h-10 w-full rounded-md px-6 text-sm font-bold transition disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted enabled:bg-secondary-400 enabled:text-ink-inverse enabled:hover:bg-secondary-500 sm:w-auto"
            >
              Search
            </button>
          </div>

          <label className="flex shrink-0 cursor-pointer items-center gap-2 self-start lg:self-center">
            <input
              type="checkbox"
              checked={includeViaRoutes}
              onChange={(e) => {
                setIncludeViaRoutes(e.target.checked)
                setSearched(false)
              }}
              className="h-4 w-4 rounded border-secondary-300 text-primary focus:ring-primary"
            />
            <span className="text-sm font-medium text-ink">Include via routes</span>
          </label>
        </div>
      </div>

      <div className="mt-6">
        {!searched ? null : results.length === 0 ? (
          <p className="py-10 text-center text-sm text-ink-muted">
            No routes found. Try Bangalore and Kanigiri.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-md border border-secondary-200">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Services</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => (
                  <RouteResultRow
                    key={row.id}
                    row={row}
                    triggered={triggeredId === row.id}
                    onTrigger={() => setTriggeredId(row.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function RouteResultRow({
  row,
  triggered,
  onTrigger,
}: {
  row: RouteSearchResult
  triggered: boolean
  onTrigger: () => void
}) {
  return (
    <tr className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40">
      <td className="px-4 py-3.5">
        <span className="font-medium text-ink">{row.route}</span>
        {row.viaRoute && (
          <span className="ml-2 rounded bg-primary-50 px-1.5 py-0.5 text-xs font-semibold text-primary">
            Via
          </span>
        )}
      </td>
      <td className="px-4 py-3.5 text-ink">{row.date}</td>
      <td className="px-4 py-3.5 text-ink">{row.services}</td>
      <td className="px-4 py-3.5 text-right">
        {triggered ? (
          <span className="text-sm font-semibold text-success">IR triggered</span>
        ) : (
          <button
            type="button"
            onClick={onTrigger}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Trigger inventory refresh
          </button>
        )}
      </td>
    </tr>
  )
}

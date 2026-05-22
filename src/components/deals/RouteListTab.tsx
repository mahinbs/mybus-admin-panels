import {
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  MoreVertical,
  Plus,
  Search,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { AVAILABLE_ROUTES, ROUTE_LISTS } from '../../data/myDealsMock.ts'

function SourceDestBadge() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-warning text-[10px] font-bold text-ink-inverse">
      S-D
    </span>
  )
}

export default function RouteListTab() {
  const [listSearch, setListSearch] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [source, setSource] = useState('Bangalore')
  const [destination, setDestination] = useState('Nellore')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(AVAILABLE_ROUTES.map((r) => r.id)),
  )

  const swapLocations = () => {
    const s = source
    setSource(destination)
    setDestination(s)
  }

  const toggleRoute = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const removeSelected = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  const clearSelection = () => setSelectedIds(new Set())

  const selectedRoutes = AVAILABLE_ROUTES.filter((r) => selectedIds.has(r.id))
  const listCount = ROUTE_LISTS.length

  return (
    <div className="mt-6">
      <div className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
        {/* List header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-200 px-4 py-3">
          <h2 className="text-sm font-bold text-ink">
            My List ({listCount})
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              Create List
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={listSearch}
                onChange={(e) => setListSearch(e.target.value)}
                placeholder="search"
                className="w-40 rounded-md border border-secondary-200 py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 sm:w-48"
              />
            </div>
          </div>
        </div>

        {/* Expandable list item */}
        {ROUTE_LISTS.filter((list) =>
          list.listName.toLowerCase().includes(listSearch.toLowerCase()),
        ).map((list) => (
          <div key={list.id}>
            <div className="flex w-full items-center justify-between border-b border-secondary-200 px-4 py-3">
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                className="flex flex-1 items-center justify-between text-left transition hover:opacity-80"
              >
                <span className="text-sm font-semibold capitalize text-ink">
                  {list.listName}
                </span>
                {expanded ? (
                  <ChevronUp className="h-5 w-5 text-primary" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-primary" />
                )}
              </button>
              <button
                type="button"
                className="ml-2 rounded p-1 text-ink-muted hover:bg-secondary-100"
                aria-label="More options"
              >
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>

            {expanded && (
              <div className="border-b border-secondary-200 bg-surface-muted/40 p-4">
                {/* Source / Destination search */}
                <div className="flex flex-wrap items-end gap-2">
                  <div className="min-w-[120px] flex-1">
                    <label className="mb-1 block text-xs font-medium text-ink-muted">
                      Source
                    </label>
                    <input
                      type="text"
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      className="w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={swapLocations}
                    className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-primary hover:bg-primary-50"
                    aria-label="Swap source and destination"
                  >
                    <ArrowLeftRight className="h-5 w-5" />
                  </button>
                  <div className="min-w-[120px] flex-1">
                    <label className="mb-1 block text-xs font-medium text-ink-muted">
                      Destination
                    </label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary"
                    />
                  </div>
                  <button
                    type="button"
                    className="rounded-md border border-secondary-300 bg-secondary-100 px-5 py-2 text-sm font-medium text-ink hover:bg-secondary-200"
                  >
                    Search
                  </button>
                </div>

                {/* Two-column route picker */}
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  {/* Available */}
                  <div className="rounded-md border border-secondary-200 bg-surface">
                    <div className="border-b border-secondary-200 px-3 py-2">
                      <p className="text-xs font-semibold text-ink-muted">
                        Available routes
                      </p>
                    </div>
                    <ul className="divide-y divide-secondary-100">
                      {AVAILABLE_ROUTES.map((route) => (
                        <li key={route.id}>
                          <label className="flex cursor-pointer items-start gap-3 px-3 py-3 hover:bg-surface-muted">
                            <input
                              type="checkbox"
                              checked={selectedIds.has(route.id)}
                              onChange={() => toggleRoute(route.id)}
                              className="mt-1 h-4 w-4 rounded border-secondary-300 text-primary focus:ring-primary"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <SourceDestBadge />
                                <span className="text-sm font-medium text-ink">
                                  {route.route}
                                </span>
                              </div>
                              <button
                                type="button"
                                className="mt-1 flex items-center gap-0.5 text-xs font-medium text-primary hover:underline"
                              >
                                (or select services below)
                                <ChevronDown className="h-3 w-3" />
                              </button>
                            </div>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Selected */}
                  <div className="rounded-md border border-secondary-200 bg-surface">
                    <div className="border-b border-secondary-200 px-3 py-2">
                      <p className="text-xs font-semibold text-ink-muted">
                        Selected routes
                      </p>
                    </div>
                    {selectedRoutes.length === 0 ? (
                      <p className="px-3 py-8 text-center text-sm text-ink-muted">
                        No routes selected
                      </p>
                    ) : (
                      <ul className="divide-y divide-secondary-100">
                        {selectedRoutes.map((route) => (
                          <li
                            key={route.id}
                            className="flex items-center justify-between gap-2 px-3 py-3"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <SourceDestBadge />
                              <div>
                                <p className="text-sm font-medium text-ink">
                                  {route.route}
                                </p>
                                <p className="text-xs text-ink-muted">
                                  All service(s) selected
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeSelected(route.id)}
                              className="shrink-0 rounded p-1 text-ink-muted hover:bg-secondary-100 hover:text-ink"
                              aria-label={`Remove ${route.route}`}
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="rounded-md border-2 border-primary bg-surface px-5 py-2 text-sm font-bold text-primary hover:bg-primary-50"
                  >
                    Clear selection
                  </button>
                  <button
                    type="button"
                    disabled={selectedRoutes.length === 0}
                    className="rounded-md bg-secondary-300 px-6 py-2 text-sm font-bold text-ink-inverse disabled:cursor-not-allowed disabled:opacity-70 enabled:bg-primary enabled:hover:bg-primary-dark"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

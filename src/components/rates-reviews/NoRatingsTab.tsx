import { ArrowDown, ArrowUp, ArrowUpDown, Calendar, ChevronDown, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  NO_RATINGS_DATE_RANGES,
  RNR_LOCATIONS,
  RNR_SERVICE_FILTERS,
  UNRATED_PASSENGERS,
  UNRATED_PASSENGERS_TOTAL,
} from '../../data/ratesReviewsMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'

type TravelSort = 'asc' | 'desc' | null

export default function NoRatingsTab() {
  const [pnrQuery, setPnrQuery] = useState('')
  const [source, setSource] = useState<string>(RNR_LOCATIONS[0])
  const [destination, setDestination] = useState<string>(RNR_LOCATIONS[0])
  const [service, setService] = useState<string>(RNR_SERVICE_FILTERS[0])
  const [dateRange, setDateRange] = useState<string>(NO_RATINGS_DATE_RANGES[0])
  const [dateOpen, setDateOpen] = useState(false)
  const [travelSort, setTravelSort] = useState<TravelSort>(null)
  const [sentIds, setSentIds] = useState<Set<string>>(
    () => new Set(UNRATED_PASSENGERS.filter((p) => p.notificationSent).map((p) => p.id)),
  )

  const passengers = useMemo(() => {
    let list = [...UNRATED_PASSENGERS]
    const q = pnrQuery.trim().toLowerCase()

    if (q) {
      list = list.filter(
        (p) =>
          p.pnr.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          p.phone.replace(/\s/g, '').includes(q.replace(/\s/g, '')),
      )
    }
    if (source !== 'All') {
      list = list.filter((p) => p.route.startsWith(source))
    }
    if (destination !== 'All') {
      list = list.filter((p) => p.route.endsWith(destination) || p.route.includes(destination))
    }
    if (service !== 'All') {
      list = list.filter((p) => p.service === service)
    }

    if (travelSort) {
      list.sort((a, b) =>
        travelSort === 'asc'
          ? a.travelTimestamp - b.travelTimestamp
          : b.travelTimestamp - a.travelTimestamp,
      )
    }

    return list
  }, [pnrQuery, source, destination, service, travelSort])

  const cycleTravelSort = () => {
    setTravelSort((prev) => (prev === null ? 'desc' : prev === 'desc' ? 'asc' : null))
  }

  const TravelSortIcon =
    travelSort === 'asc' ? ArrowUp : travelSort === 'desc' ? ArrowDown : ArrowUpDown

  return (
    <div className="mt-6">
      <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
        <div className="border-b border-secondary-200 px-4 py-3">
          <h2 className="text-sm font-bold text-ink">
            Passengers not rated ({UNRATED_PASSENGERS_TOTAL})
          </h2>
        </div>

        <div className="flex flex-wrap items-end gap-2 border-b border-secondary-100 px-4 py-3">
          <div className="relative min-w-[160px] flex-1 sm:max-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={pnrQuery}
              onChange={(e) => setPnrQuery(e.target.value)}
              placeholder="Search PNR"
              className="h-9 w-full rounded border border-secondary-200 bg-surface py-2 pl-9 pr-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <FilterDropdown
            prefixLabel="Source"
            value={source}
            options={[...RNR_LOCATIONS]}
            onChange={setSource}
            searchable
          />
          <FilterDropdown
            prefixLabel="Destination"
            value={destination}
            options={[...RNR_LOCATIONS]}
            onChange={setDestination}
            searchable
          />
          <FilterDropdown
            prefixLabel="Service"
            value={service}
            options={[...RNR_SERVICE_FILTERS]}
            onChange={setService}
          />

          <div className="relative">
            <button
              type="button"
              onClick={() => setDateOpen((o) => !o)}
              className="flex h-9 items-center gap-1.5 rounded border border-secondary-200 bg-surface px-3 text-sm text-ink hover:border-primary-200"
            >
              <Calendar className="h-4 w-4 text-ink-muted" />
              {dateRange}
              <ChevronDown className="h-4 w-4 text-ink-muted" />
            </button>
            {dateOpen && (
              <>
                <button
                  type="button"
                  className="fixed inset-0 z-10"
                  aria-label="Close date range"
                  onClick={() => setDateOpen(false)}
                />
                <ul className="absolute left-0 z-20 mt-1 min-w-[140px] rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                  {NO_RATINGS_DATE_RANGES.map((range) => (
                    <li key={range}>
                      <button
                        type="button"
                        onClick={() => {
                          setDateRange(range)
                          setDateOpen(false)
                        }}
                        className={`w-full px-3 py-2 text-left text-xs hover:bg-surface-muted ${
                          dateRange === range ? 'font-semibold text-primary' : 'text-ink'
                        }`}
                      >
                        {range}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="ml-auto flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
            >
              Send Excel
            </button>
            <button
              type="button"
              className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
            >
              Notify all
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead>
              <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                <th className="px-4 py-3">Passenger</th>
                <th className="px-4 py-3">Source - Destination</th>
                <th className="px-4 py-3">PNR</th>
                <th className="px-4 py-3">
                  <button
                    type="button"
                    onClick={cycleTravelSort}
                    className="inline-flex items-center gap-1 hover:text-ink"
                  >
                    Travel date
                    <TravelSortIcon className="h-3.5 w-3.5" />
                  </button>
                </th>
                <th className="px-4 py-3">Remarks</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {passengers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-sm text-ink-muted">
                    No passengers match your filters.
                  </td>
                </tr>
              ) : (
                passengers.map((passenger) => {
                  const isSent = sentIds.has(passenger.id)
                  return (
                    <tr
                      key={passenger.id}
                      className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/50"
                    >
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-ink">{passenger.name}</p>
                        <p className="text-xs text-ink-muted">{passenger.phone}</p>
                      </td>
                      <td className="px-4 py-3.5 text-ink">{passenger.route}</td>
                      <td className="px-4 py-3.5 font-medium text-ink">{passenger.pnr}</td>
                      <td className="px-4 py-3.5 text-ink">{passenger.travelDate}</td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Add remarks
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {isSent ? (
                          <span className="inline-block rounded-full border border-secondary-200 bg-secondary-50 px-4 py-1 text-xs font-medium text-ink-muted">
                            Sent
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setSentIds((prev) => new Set(prev).add(passenger.id))
                            }
                            className="rounded-full border border-primary bg-primary px-4 py-1 text-xs font-bold text-ink-inverse transition hover:bg-primary-dark"
                          >
                            Notify
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {passengers.length > 0 && (
          <p className="border-t border-secondary-100 px-4 py-3 text-center text-xs text-ink-muted">
            Showing {passengers.length} of {UNRATED_PASSENGERS_TOTAL} passengers
          </p>
        )}
      </section>
    </div>
  )
}

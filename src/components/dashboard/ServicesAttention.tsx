import { Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  LOCATIONS,
  SERVICES,
  SORT_OPTIONS,
} from '../../data/dashboardMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'
import CreateMyDealModal from './CreateMyDealModal.tsx'
import OccupancyRing from './OccupancyRing.tsx'
import RevMaxProgramModal from './RevMaxProgramModal.tsx'

function occupancyColor(level: string) {
  if (level === 'High') return 'text-success'
  if (level === 'Low') return 'text-danger'
  return 'text-warning'
}

export default function ServicesAttention() {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id)
  const [dayTab, setDayTab] = useState<'today' | 'tomorrow'>('today')
  const [sortBy, setSortBy] = useState<string>(SORT_OPTIONS[0])
  const [source, setSource] = useState<string>(LOCATIONS[0])
  const [destination, setDestination] = useState<string>(LOCATIONS[0])
  const [createDealOpen, setCreateDealOpen] = useState(false)
  const [revMaxOpen, setRevMaxOpen] = useState(false)

  const filteredServices = useMemo(() => {
    let list = [...SERVICES]
    if (source !== 'All') {
      list = list.filter((s) => s.route.includes(source))
    }
    if (destination !== 'All') {
      list = list.filter((s) => s.route.includes(destination))
    }
    if (sortBy === 'Low occupancy' || sortBy === 'High occupancy') {
      list.sort((a, b) =>
        sortBy === 'Low occupancy'
          ? a.occupancy - b.occupancy
          : b.occupancy - a.occupancy,
      )
    } else if (sortBy === 'Low rating' || sortBy === 'High rating') {
      list.sort((a, b) =>
        sortBy === 'Low rating' ? a.rating - b.rating : b.rating - a.rating,
      )
    }
    return list
  }, [source, destination, sortBy])

  const selected = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0]

  return (
    <>
    <CreateMyDealModal
      service={createDealOpen ? selected : null}
      onClose={() => setCreateDealOpen(false)}
    />
    <RevMaxProgramModal open={revMaxOpen} onClose={() => setRevMaxOpen(false)} />
    <section className="rounded-xl border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-200 px-4 py-3">
        <h2 className="text-base font-bold text-ink">Services that need attention</h2>
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown
            prefixLabel="Sort by"
            value={sortBy}
            options={[...SORT_OPTIONS]}
            onChange={setSortBy}
            variant="sort"
          />
          <FilterDropdown
            prefixLabel="Source"
            value={source}
            options={[...LOCATIONS]}
            onChange={setSource}
            searchable
          />
          <FilterDropdown
            prefixLabel="Destination"
            value={destination}
            options={[...LOCATIONS]}
            onChange={setDestination}
            searchable
          />
          <div className="flex rounded-md border border-secondary-200 p-0.5 text-sm">
            <button
              type="button"
              onClick={() => setDayTab('today')}
              className={`rounded px-3 py-1 font-medium ${
                dayTab === 'today' ? 'bg-primary text-ink-inverse' : 'text-ink-muted'
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setDayTab('tomorrow')}
              className={`rounded px-3 py-1 font-medium ${
                dayTab === 'tomorrow' ? 'bg-primary text-ink-inverse' : 'text-ink-muted'
              }`}
            >
              Tomorrow
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Service list */}
        <div className="max-h-[420px] overflow-y-auto border-b border-secondary-200 lg:col-span-3 lg:border-b-0 lg:border-r">
          {filteredServices.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setSelectedId(service.id)}
              className={`w-full border-b border-secondary-100 px-4 py-3 text-left transition hover:bg-primary-50 ${
                selectedId === service.id ? 'bg-primary-50 border-l-4 border-l-primary' : ''
              }`}
            >
              <p className="text-sm text-ink-muted">{service.time}</p>
              <p className="text-sm font-semibold text-ink">{service.route}</p>
              <p className={`mt-1 text-sm font-medium ${occupancyColor(service.level)}`}>
                {service.level} {service.occupancy}%
              </p>
            </button>
          ))}
          <button type="button" className="w-full px-4 py-3 text-left text-sm font-medium text-primary hover:underline">
            View all services
          </button>
        </div>

        {/* Service detail */}
        <div className="border-b border-secondary-200 px-4 py-4 lg:col-span-6 lg:border-b-0 lg:border-r">
          <p className="text-sm text-ink-muted">{selected.time}</p>
          <h3 className="text-base font-bold text-ink">{selected.route}</h3>
          <p className="mt-1 text-sm text-ink-muted">{selected.busType}</p>
          <div className="mt-2 flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="font-semibold">{selected.rating}</span>
            <span className="text-ink-muted">({selected.ratingsCount} ratings)</span>
          </div>

          <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:items-start sm:gap-8">
            <OccupancyRing value={selected.occupancy} />
            <div>
              <p className="text-sm font-semibold text-ink">Overall occupancy</p>
              <p className="mt-4 text-sm font-semibold text-ink-muted">Selling price range</p>
              <p className="text-sm text-ink">
                <span className="font-medium">Seater</span> — {selected.seaterPrice}
              </p>
              <p className="text-sm text-ink">
                <span className="font-medium">Sleeper</span> — {selected.sleeperPrice}
              </p>
              <p className="mt-3 text-sm text-ink-muted">
                SRP rank bucket: <span className="font-medium text-ink">{selected.srpRank}</span>
              </p>
              <button type="button" className="mt-2 text-sm font-medium text-primary hover:underline">
                Compare with competitors
              </button>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-3 p-4 lg:col-span-3">
          <div className="rounded-lg border border-secondary-200 bg-surface-muted/50 p-3">
            <p className="text-sm font-semibold text-ink">
              Boost occupancy with <span className="text-primary">MY Deal</span>
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Offer 15% discount to increase bookings on this service.
            </p>
            <button
              type="button"
              onClick={() => setCreateDealOpen(true)}
              className="mt-3 w-full rounded-md bg-primary px-3 py-2 text-sm font-bold text-ink-inverse hover:bg-primary-dark"
            >
              Create MY Deal
            </button>
          </div>
          <div className="rounded-lg border border-secondary-200 bg-surface-muted/50 p-3">
            <p className="text-sm font-semibold text-ink">
              Join <span className="text-primary">revMax</span> program
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Dynamic pricing to optimize revenue on low-occupancy routes.
            </p>
            <button
              type="button"
              onClick={() => setRevMaxOpen(true)}
              className="mt-3 w-full rounded-md bg-primary px-3 py-2 text-sm font-bold text-ink-inverse hover:bg-primary-dark"
            >
              Enrol in revMax
            </button>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

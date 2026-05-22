import { Download, Search, SlidersHorizontal, Users } from 'lucide-react'
import type { ArrivalService } from '../../data/arrivalReportsMock.ts'

type ArrivalServiceListProps = {
  services: ArrivalService[]
  selectedId: string
  searchQuery: string
  onSearchChange: (q: string) => void
  onSelect: (id: string) => void
}

export default function ArrivalServiceList({
  services,
  selectedId,
  searchQuery,
  onSearchChange,
  onSelect,
}: ArrivalServiceListProps) {
  return (
    <div className="flex h-full flex-col border-r border-secondary-200 bg-surface">
      <div className="border-b border-secondary-200 p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Services"
            className="h-9 w-full rounded border border-secondary-200 py-2 pl-9 pr-9 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:bg-surface-muted"
            aria-label="Filter"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
        <button
          type="button"
          className="mt-2 w-full rounded bg-secondary-700 py-2 text-sm font-semibold text-ink-inverse hover:bg-secondary-800"
        >
          Search Service
        </button>
      </div>

      <ul className="flex-1 overflow-y-auto">
        {services.map((service) => {
          const selected = service.id === selectedId
          return (
            <li key={service.id}>
              <button
                type="button"
                onClick={() => onSelect(service.id)}
                className={`w-full border-b border-secondary-100 px-3 py-3 text-left transition ${
                  selected ? 'bg-secondary-100' : 'hover:bg-surface-muted/60'
                }`}
              >
                <p className="font-bold text-ink">{service.route}</p>
                <p className="text-xs text-ink-muted">
                  {service.status} · {service.routeCode}
                </p>
                <p className="mt-0.5 text-xs font-medium text-success">{service.vehicleId}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary">Full tracking</span>
                  <div className="flex items-center gap-2 text-ink-muted">
                    <span className="inline-flex items-center gap-0.5 text-xs">
                      <Users className="h-3.5 w-3.5" />
                      {service.passengerCount}
                    </span>
                    <Download className="h-3.5 w-3.5" />
                  </div>
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

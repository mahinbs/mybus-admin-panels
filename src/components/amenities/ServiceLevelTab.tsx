import { useMemo, useState } from 'react'
import {
  AMENITY_FILTER_BUS_TYPES,
  AMENITY_ITEMS,
  findAmenityServices,
  type AmenityServiceRow,
} from '../../data/amenitiesMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'
import AmenityCheckboxRow from './AmenityCheckboxRow.tsx'

export default function ServiceLevelTab() {
  const [source, setSource] = useState('')
  const [destination, setDestination] = useState('')
  const [busTypeFilter, setBusTypeFilter] = useState<string>(AMENITY_FILTER_BUS_TYPES[0])
  const [searched, setSearched] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [serviceAmenities, setServiceAmenities] = useState<Set<string>>(new Set())
  const [submitted, setSubmitted] = useState(false)

  const services = useMemo(
    () => findAmenityServices(source, destination, busTypeFilter),
    [source, destination, busTypeFilter],
  )

  const canSearch = source.trim().length > 0 && destination.trim().length > 0

  const selectedService = services.find((s) => s.id === selectedServiceId) ?? null

  const handleSearch = () => {
    setSearched(true)
    setSelectedServiceId(null)
    setSubmitted(false)
  }

  const selectService = (service: AmenityServiceRow) => {
    setSelectedServiceId(service.id)
    setServiceAmenities(new Set(service.enabledIds))
    setSubmitted(false)
  }

  const toggleAmenity = (id: string, checked: boolean) => {
    setServiceAmenities((prev) => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
    setSubmitted(false)
  }

  return (
    <div className="px-3 py-5 sm:px-4 sm:py-6 lg:px-6">
      <div className="flex flex-col gap-4 border border-secondary-200 bg-surface-muted/30 p-3 sm:p-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between">
        <div className="flex w-full flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
          <div className="w-full min-w-0 sm:max-w-[200px]">
            <label htmlFor="svc-source" className="mb-1.5 block text-sm font-semibold text-ink">
              Source
            </label>
            <input
              id="svc-source"
              type="text"
              value={source}
              onChange={(e) => {
                setSource(e.target.value)
                setSearched(false)
              }}
              placeholder="Source"
              className="h-11 w-full rounded-md border border-secondary-200 px-3 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:h-10 sm:text-sm"
            />
          </div>
          <div className="w-full min-w-0 sm:max-w-[200px]">
            <label htmlFor="svc-dest" className="mb-1.5 block text-sm font-semibold text-ink">
              Destination
            </label>
            <input
              id="svc-dest"
              type="text"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value)
                setSearched(false)
              }}
              placeholder="Destination"
              className="h-11 w-full rounded-md border border-secondary-200 px-3 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:h-10 sm:text-sm"
            />
          </div>
          <button
            type="button"
            disabled={!canSearch}
            onClick={handleSearch}
            className="h-11 w-full rounded-md px-6 text-sm font-bold transition disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted enabled:bg-secondary-400 enabled:text-ink-inverse enabled:hover:bg-secondary-500 sm:h-10 sm:w-auto"
          >
            Search
          </button>
        </div>
        <div className="w-full min-w-0 lg:w-auto">
          <FilterDropdown
            prefixLabel="Filter By"
            value={busTypeFilter}
            options={[...AMENITY_FILTER_BUS_TYPES]}
            onChange={setBusTypeFilter}
            className="w-full [&>button]:w-full [&>button]:justify-between sm:[&>button]:w-auto"
          />
        </div>
      </div>

      <div className="mt-5 sm:mt-6">
        {!searched ? (
          <p className="px-1 py-10 text-center text-sm text-ink-muted sm:py-12">
            Enter source and destination, then search to configure service-level amenities.
          </p>
        ) : services.length === 0 ? (
          <p className="px-1 py-10 text-center text-sm text-ink-muted sm:py-12">
            No services found. Try Bangalore → Kanigiri.
          </p>
        ) : (
          <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,280px)_1fr]">
            <ul className="flex flex-col gap-2">
              {services.map((service) => {
                const selected = selectedServiceId === service.id
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => selectService(service)}
                      className={`w-full rounded-lg border px-3 py-3 text-left text-sm transition ${
                        selected
                          ? 'border-primary bg-primary-50 ring-1 ring-primary/20'
                          : 'border-secondary-200 hover:border-primary/40'
                      }`}
                    >
                      <span className="block break-words font-semibold text-ink">
                        {service.time}, {service.route}
                      </span>
                      <span className="mt-0.5 block break-words text-xs text-ink-muted">
                        {service.busType}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            {selectedService ? (
              <div className="min-w-0">
                <p className="mb-3 break-words text-sm font-semibold text-ink">
                  Amenities for {selectedService.time}, {selectedService.route}
                </p>
                <div className="overflow-hidden rounded-md border border-secondary-200">
                  {AMENITY_ITEMS.map((item, index) => (
                    <AmenityCheckboxRow
                      key={item.id}
                      label={item.label}
                      checked={serviceAmenities.has(item.id)}
                      onChange={(checked) => toggleAmenity(item.id, checked)}
                      zebra={index % 2 === 1}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="mt-5 h-11 w-full rounded-md bg-primary px-8 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:mt-6 sm:h-auto sm:w-auto sm:py-2.5"
                >
                  Submit
                </button>
                {submitted && (
                  <p className="mt-2 text-center text-sm font-medium text-success sm:text-left">
                    Service amenities saved
                  </p>
                )}
              </div>
            ) : (
              <p className="flex items-center justify-center py-10 text-center text-sm text-ink-muted sm:justify-start sm:py-12 sm:text-left">
                Select a service to edit amenities
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

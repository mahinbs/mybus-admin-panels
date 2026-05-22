import { useEffect, useState } from 'react'
import {
  AMENITY_BUS_TYPES,
  AMENITY_ITEMS,
  DEFAULT_BUS_TYPE_AMENITIES,
  PLATFORM_DEFAULT_AMENITIES,
} from '../../data/amenitiesMock.ts'
import AmenityCheckboxRow from './AmenityCheckboxRow.tsx'

export default function BusTypeLevelTab() {
  const [busType, setBusType] = useState<string>(AMENITY_BUS_TYPES[0])
  const [enabledIds, setEnabledIds] = useState<Set<string>>(new Set())
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const defaults = DEFAULT_BUS_TYPE_AMENITIES[busType] ?? []
    setEnabledIds(new Set(defaults))
    setSubmitted(false)
  }, [busType])

  const platformIds = new Set(PLATFORM_DEFAULT_AMENITIES[busType] ?? [])

  const toggle = (id: string, checked: boolean) => {
    setEnabledIds((prev) => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
    setSubmitted(false)
  }

  return (
    <div className="px-3 py-5 sm:px-4 sm:py-6 lg:px-6">
      <div className="mb-5 w-full sm:mb-6 sm:max-w-md">
        <label htmlFor="amenity-bus-type" className="mb-1.5 block text-sm font-semibold text-ink">
          Bus Type
        </label>
        <select
          id="amenity-bus-type"
          value={busType}
          onChange={(e) => setBusType(e.target.value)}
          className="h-11 w-full rounded-md border border-secondary-200 bg-surface px-3 text-base text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:h-10 sm:text-sm"
        >
          {AMENITY_BUS_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Mobile: stacked columns */}
      <div className="space-y-4 md:hidden">
        <div className="overflow-hidden rounded-md border border-secondary-200">
          <div className="border-b border-secondary-200 bg-secondary-50 px-3 py-2.5 text-sm font-semibold text-ink sm:px-4 sm:py-3">
            {busType}
          </div>
          {AMENITY_ITEMS.map((item, index) => (
            <AmenityCheckboxRow
              key={item.id}
              label={item.label}
              checked={enabledIds.has(item.id)}
              onChange={(checked) => toggle(item.id, checked)}
              zebra={index % 2 === 1}
            />
          ))}
        </div>
        <div className="overflow-hidden rounded-md border border-secondary-200">
          <div className="border-b border-secondary-200 bg-secondary-50 px-3 py-2.5 text-sm font-semibold text-ink-muted sm:px-4 sm:py-3">
            Platform default
          </div>
          {AMENITY_ITEMS.map((item, index) => (
            <AmenityCheckboxRow
              key={`platform-m-${item.id}`}
              label={item.label}
              checked={platformIds.has(item.id)}
              disabled
              zebra={index % 2 === 1}
            />
          ))}
        </div>
      </div>

      {/* Tablet+: side-by-side grid */}
      <div className="hidden overflow-hidden rounded-md border border-secondary-200 md:block">
        <div className="grid grid-cols-2 border-b border-secondary-200 bg-secondary-50 text-sm font-semibold text-ink">
          <div className="px-4 py-3">{busType}</div>
          <div className="border-l border-secondary-200 px-4 py-3 text-ink-muted">-</div>
        </div>
        <div className="grid grid-cols-2">
          <div className="border-r border-secondary-200">
            {AMENITY_ITEMS.map((item, index) => (
              <AmenityCheckboxRow
                key={item.id}
                label={item.label}
                checked={enabledIds.has(item.id)}
                onChange={(checked) => toggle(item.id, checked)}
                zebra={index % 2 === 1}
              />
            ))}
          </div>
          <div>
            {AMENITY_ITEMS.map((item, index) => (
              <AmenityCheckboxRow
                key={`platform-${item.id}`}
                label={item.label}
                checked={platformIds.has(item.id)}
                disabled
                zebra={index % 2 === 1}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="h-11 w-full rounded-md bg-primary px-8 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:h-auto sm:w-auto sm:py-2.5"
        >
          Submit
        </button>
        {submitted && (
          <span className="text-center text-sm font-medium text-success sm:text-left">
            Amenities saved for {busType}
          </span>
        )}
      </div>
    </div>
  )
}

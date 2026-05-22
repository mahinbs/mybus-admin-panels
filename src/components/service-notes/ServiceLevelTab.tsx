import { useMemo, useState } from 'react'
import {
  DEFAULT_GLOBAL_POLICY,
  findPolicyServices,
  type GlobalPolicyState,
  type PolicyServiceRow,
} from '../../data/serviceNotesMock.ts'
import PolicyFields from './PolicyFields.tsx'

export default function ServiceLevelTab() {
  const [source, setSource] = useState('')
  const [destination, setDestination] = useState('')
  const [searched, setSearched] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [servicePolicy, setServicePolicy] = useState<GlobalPolicyState>(DEFAULT_GLOBAL_POLICY)
  const [saved, setSaved] = useState(false)

  const services = useMemo(
    () => findPolicyServices(source, destination),
    [source, destination],
  )

  const canSearch = source.trim().length > 0 && destination.trim().length > 0

  const handleSearch = () => {
    setSearched(true)
    setSelectedServiceId(null)
    setSaved(false)
  }

  const selectService = (service: PolicyServiceRow) => {
    setSelectedServiceId(service.id)
    setServicePolicy({ ...DEFAULT_GLOBAL_POLICY })
    setSaved(false)
  }

  return (
    <div className="px-4 py-6 lg:px-6">
      <h2 className="mb-4 text-sm font-semibold text-ink-muted sm:text-base">
        Search for service to view or apply policy
      </h2>

      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
        <div className="w-full min-w-0 flex-1 sm:max-w-[220px]">
          <label htmlFor="policy-source" className="mb-1.5 block text-sm font-semibold text-ink">
            Source
          </label>
          <input
            id="policy-source"
            type="text"
            value={source}
            onChange={(e) => {
              setSource(e.target.value)
              setSearched(false)
            }}
            placeholder="Enter Source City"
            className="h-10 w-full rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="w-full min-w-0 flex-1 sm:max-w-[220px]">
          <label htmlFor="policy-dest" className="mb-1.5 block text-sm font-semibold text-ink">
            Destination
          </label>
          <input
            id="policy-dest"
            type="text"
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value)
              setSearched(false)
            }}
            placeholder="Enter Destination City"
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

      <div className="mt-8">
        {!searched ? (
          <p className="py-8 text-center text-sm text-ink-muted">
            Enter source and destination to find services.
          </p>
        ) : services.length === 0 ? (
          <p className="py-8 text-center text-sm text-ink-muted">
            No services found. Try Bangalore → Kanigiri.
          </p>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,260px)_1fr]">
            <ul className="flex flex-col gap-2 sm:max-h-none">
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
                      <span className="font-semibold text-ink">
                        {service.time}, {service.route}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            {selectedServiceId ? (
              <div className="min-w-0">
                <PolicyFields
                  policy={servicePolicy}
                  onChange={(p) => {
                    setServicePolicy(p)
                    setSaved(false)
                  }}
                  showGlobalBadge={false}
                />
                <button
                  type="button"
                  onClick={() => setSaved(true)}
                  className="mt-4 w-full rounded-md bg-primary px-8 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto"
                >
                  Apply to service
                </button>
                {saved && (
                  <p className="mt-2 text-sm font-medium text-success">
                    Policies applied to service
                  </p>
                )}
              </div>
            ) : (
              <p className="flex items-center py-8 text-sm text-ink-muted">
                Select a service to view or edit policies
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

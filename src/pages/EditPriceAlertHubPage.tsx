import { ArrowLeft, Check, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import {
  getHubRouteIds,
  getPriceAlertHubOptions,
  PRICE_ALERT_ROUTES,
  updatePriceAlertHub,
} from '../data/priceAlertMock.ts'

export default function EditPriceAlertHubPage() {
  const navigate = useNavigate()
  const { hubName: hubNameParam } = useParams<{ hubName: string }>()
  const originalHubName = hubNameParam ? decodeURIComponent(hubNameParam) : ''
  const hubExists = originalHubName && getPriceAlertHubOptions().includes(originalHubName)

  const [hubName, setHubName] = useState(originalHubName)
  const [routeQuery, setRouteQuery] = useState('')
  const [initialRouteIds] = useState(() => getHubRouteIds(originalHubName))
  const [selectedRouteIds, setSelectedRouteIds] = useState<Set<string>>(
    () => new Set(initialRouteIds),
  )

  const trimmedHubName = hubName.trim()
  const canSave = trimmedHubName.length > 0 && selectedRouteIds.size > 0
  const hasChanges =
    trimmedHubName !== originalHubName ||
    selectedRouteIds.size !== initialRouteIds.length ||
    [...selectedRouteIds].some((id) => !initialRouteIds.includes(id))

  const filteredRoutes = useMemo(() => {
    const query = routeQuery.trim().toLowerCase()
    if (!query) return PRICE_ALERT_ROUTES
    return PRICE_ALERT_ROUTES.filter((route) => route.label.toLowerCase().includes(query))
  }, [routeQuery])

  const assignedRoutes = useMemo(
    () => PRICE_ALERT_ROUTES.filter((route) => selectedRouteIds.has(route.id)),
    [selectedRouteIds],
  )

  if (!hubExists) {
    return <Navigate to="/price-alert" replace />
  }

  const toggleRoute = (routeId: string) => {
    setSelectedRouteIds((current) => {
      const next = new Set(current)
      if (next.has(routeId)) next.delete(routeId)
      else next.add(routeId)
      return next
    })
  }

  const handleSelectAllVisible = () => {
    setSelectedRouteIds((current) => {
      const next = new Set(current)
      filteredRoutes.forEach((route) => next.add(route.id))
      return next
    })
  }

  const handleClearRoutes = () => {
    setSelectedRouteIds(new Set())
  }

  const handleSave = () => {
    if (!canSave) return
    updatePriceAlertHub(originalHubName, trimmedHubName, [...selectedRouteIds])
    navigate('/price-alert', {
      replace: true,
      state: { updatedHubName: trimmedHubName },
    })
  }

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            to="/price-alert"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-primary bg-surface px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-primary transition hover:bg-primary-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Link>
          <p className="text-sm text-ink-muted">
            <Link to="/price-alert" className="text-primary hover:underline">
              Price Alert
            </Link>
            <span className="mx-1.5">&gt;</span>
            <span className="font-semibold text-primary">Edit Hub</span>
          </p>
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="border-b border-secondary-200 px-4 py-4 sm:px-6">
            <h2 className="text-base font-bold text-primary sm:text-lg">1. Hub Name</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Editing hub: <span className="font-semibold text-ink">{originalHubName}</span>
            </p>
            <input
              type="text"
              value={hubName}
              onChange={(e) => setHubName(e.target.value)}
              placeholder="Type hub name here"
              className="mt-4 w-full max-w-xl rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="border-b border-secondary-200 px-4 py-4 sm:px-6">
            <h2 className="text-base font-bold text-primary sm:text-lg">2. Routes:</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Add or remove routes assigned to this hub.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="relative min-w-0 flex-1 sm:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={routeQuery}
                  onChange={(e) => setRouteQuery(e.target.value)}
                  placeholder="Search routes"
                  className="w-full rounded-md border border-secondary-200 bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSelectAllVisible}
                  className="rounded-md border border-secondary-200 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-primary-200 hover:text-primary"
                >
                  Select visible
                </button>
                <button
                  type="button"
                  onClick={handleClearRoutes}
                  className="rounded-md border border-secondary-200 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-primary-200 hover:text-primary"
                >
                  Clear all
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs text-ink-muted">
              {selectedRouteIds.size} route{selectedRouteIds.size === 1 ? '' : 's'} selected
            </p>

            <ul className="mt-4 divide-y divide-secondary-100 rounded-md border border-secondary-100">
              {filteredRoutes.length === 0 ? (
                <li className="px-4 py-6 text-center text-sm text-ink-muted">
                  No routes match your search.
                </li>
              ) : (
                filteredRoutes.map((route) => {
                  const checked = selectedRouteIds.has(route.id)
                  return (
                    <li key={route.id}>
                      <label className="flex cursor-pointer items-start gap-3 px-4 py-3 transition hover:bg-surface-muted/60">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRoute(route.id)}
                          className="mt-0.5 h-4 w-4 rounded border-secondary-300 text-primary focus:ring-primary"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-ink">{route.label}</span>
                          <span
                            className={`mt-0.5 inline-block text-xs font-semibold ${
                              route.hasActiveServices ? 'text-success' : 'text-ink-muted'
                            }`}
                          >
                            {route.hasActiveServices
                              ? 'Active services available'
                              : 'No active services today'}
                          </span>
                        </span>
                        {checked && (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                        )}
                      </label>
                    </li>
                  )
                })
              )}
            </ul>
          </div>

          {assignedRoutes.length > 0 && (
            <div className="border-t border-secondary-100 px-4 py-4 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Currently assigned
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {assignedRoutes.map((route) => (
                  <span
                    key={route.id}
                    className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary"
                  >
                    {route.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-secondary-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <Link
              to="/price-alert"
              className="text-center text-sm font-semibold text-primary hover:underline sm:text-left"
            >
              Cancel
            </Link>
            <button
              type="button"
              disabled={!canSave || !hasChanges}
              onClick={handleSave}
              className="h-10 w-full rounded-md px-6 text-sm font-bold uppercase tracking-wide text-ink-inverse transition disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted enabled:bg-primary enabled:hover:bg-primary-dark sm:w-auto"
            >
              Save changes
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

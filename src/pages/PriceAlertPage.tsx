import { Gem, Plus, RefreshCw } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BusEmptyIllustration from '../components/price-alert/BusEmptyIllustration.tsx'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import FilterDropdown from '../components/ui/FilterDropdown.tsx'
import {
  getHubRouteIds,
  getPriceAlertHubOptions,
  PRICE_ALERT_META,
  PRICE_ALERT_ROUTES,
} from '../data/priceAlertMock.ts'

type PriceAlertLocationState = {
  createdHubName?: string
  updatedHubName?: string
}

export default function PriceAlertPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [hubOptions, setHubOptions] = useState(() => getPriceAlertHubOptions())
  const [hub, setHub] = useState<string>(hubOptions[0] ?? 'Default')
  const [routeLabel, setRouteLabel] = useState<string>(PRICE_ALERT_ROUTES[0].label)
  const [createdHubMessage, setCreatedHubMessage] = useState<string | null>(null)

  useEffect(() => {
    const state = location.state as PriceAlertLocationState | null
    if (state?.createdHubName) {
      setCreatedHubMessage(`Hub "${state.createdHubName}" created successfully.`)
      setHubOptions(getPriceAlertHubOptions())
      setHub(state.createdHubName)
      navigate(location.pathname, { replace: true, state: null })
      return
    }
    if (state?.updatedHubName) {
      setCreatedHubMessage(`Hub "${state.updatedHubName}" updated successfully.`)
      setHubOptions(getPriceAlertHubOptions())
      setHub(state.updatedHubName)
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.pathname, location.state, navigate])

  useEffect(() => {
    if (!hubOptions.includes(hub)) {
      setHub(hubOptions[0] ?? 'Default')
    }
  }, [hub, hubOptions])

  const hubRoutes = useMemo(() => {
    const routeIds = getHubRouteIds(hub)
    return PRICE_ALERT_ROUTES.filter((route) => routeIds.includes(route.id))
  }, [hub])

  useEffect(() => {
    if (hubRoutes.length === 0) return
    if (!hubRoutes.some((route) => route.label === routeLabel)) {
      setRouteLabel(hubRoutes[0].label)
    }
  }, [hubRoutes, routeLabel])

  const selectedRoute = useMemo(
    () => hubRoutes.find((r) => r.label === routeLabel) ?? hubRoutes[0] ?? PRICE_ALERT_ROUTES[0],
    [hubRoutes, routeLabel],
  )

  const routeOptions = hubRoutes.map((r) => r.label)

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <h1 className="text-xl font-bold text-ink">Price Alert</h1>

        {createdHubMessage && (
          <div className="rounded-md border border-success/30 bg-success-light px-4 py-3 text-sm font-medium text-success">
            {createdHubMessage}
          </div>
        )}

        <div className="flex flex-wrap items-end justify-between gap-4">
          <FilterDropdown
            prefixLabel="Hub"
            value={hub}
            options={hubOptions}
            onChange={setHub}
            className="min-w-[200px] sm:min-w-[280px]"
          />

          <div className="flex flex-wrap items-start gap-3">
            <button
              type="button"
              title="Reset / Refresh"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-secondary-200 bg-surface text-ink transition hover:border-primary-200 hover:text-primary"
            >
              <RefreshCw className="h-4 w-4" strokeWidth={2} />
            </button>
            <div className="flex flex-col items-end gap-1">
              <Link
                to="/price-alert/create-hub"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
                Create Hub
              </Link>
              <p className="text-right text-[11px] text-ink-muted">
                Last updated at {PRICE_ALERT_META.lastUpdated}
              </p>
              <p className="text-right text-[11px] text-ink-muted">
                Compared against {PRICE_ALERT_META.comparedAgainst}
              </p>
            </div>
          </div>
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-200 px-4 py-3">
            <FilterDropdown
              prefixLabel="Route"
              value={routeLabel}
              options={routeOptions}
              onChange={setRouteLabel}
              searchable
              className="min-w-[220px] sm:min-w-[280px]"
            />
            <Link
              to={`/price-alert/edit-hub/${encodeURIComponent(hub)}`}
              className="w-full rounded-md border-2 border-primary bg-surface px-4 py-2 text-center text-xs font-bold uppercase tracking-wide text-primary transition hover:bg-primary-50 sm:w-auto"
            >
              Edit hub (Edit/ Add route)
            </Link>
          </div>

          {selectedRoute.hasActiveServices ? (
            <div className="px-4 py-8 text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary">
                <Gem className="h-4 w-4" strokeWidth={2} />
                Active services available
              </div>
              <p className="text-sm text-ink-muted">
                Competitor pricing and fare alerts for {selectedRoute.label} will appear here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center px-6 py-14 sm:py-16">
              <BusEmptyIllustration />
              <p className="mt-6 max-w-md text-center text-sm font-medium text-danger">
                No active services in this route for the day. Use the dropdown to choose a
                different route.
              </p>
            </div>
          )}

          <div className="border-t border-secondary-100 py-4 text-center">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              Add or Edit Competitors
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

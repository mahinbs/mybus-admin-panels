import { Gem, Plus, RefreshCw } from 'lucide-react'
import { useMemo, useState } from 'react'
import BusEmptyIllustration from '../components/price-alert/BusEmptyIllustration.tsx'
import FilterDropdown from '../components/ui/FilterDropdown.tsx'
import {
  PRICE_ALERT_HUBS,
  PRICE_ALERT_META,
  PRICE_ALERT_ROUTES,
} from '../data/priceAlertMock.ts'

export default function PriceAlertPage() {
  const [hub, setHub] = useState<string>(PRICE_ALERT_HUBS[0])
  const [routeLabel, setRouteLabel] = useState<string>(PRICE_ALERT_ROUTES[0].label)

  const selectedRoute = useMemo(
    () => PRICE_ALERT_ROUTES.find((r) => r.label === routeLabel) ?? PRICE_ALERT_ROUTES[0],
    [routeLabel],
  )

  const routeOptions = PRICE_ALERT_ROUTES.map((r) => r.label)

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5 text-sm text-ink lg:px-6">
        Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
        <button
          type="button"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Click here
        </button>
      </div>

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <h1 className="text-xl font-bold text-ink">Price Alert</h1>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <FilterDropdown
            prefixLabel="Hub"
            value={hub}
            options={[...PRICE_ALERT_HUBS]}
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
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
                Create Hub
              </button>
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
            <button
              type="button"
              className="rounded-md border-2 border-primary bg-surface px-4 py-2 text-xs font-bold uppercase tracking-wide text-primary transition hover:bg-primary-50"
            >
              Edit hub (Edit/ Add route)
            </button>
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

import { Megaphone, MousePointerClick, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  RECOMMENDED_ROUTES,
  type RecommendedRoute,
} from '../../data/sponsoredMock.ts'

type CreateSponsoredCampaignModalProps = {
  open: boolean
  prefill: RecommendedRoute | null
  onClose: () => void
}

const DATE_INPUT_CLASS =
  'relative w-full cursor-pointer rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0'

function openDatePicker(input: HTMLInputElement) {
  try {
    if ('showPicker' in input && typeof input.showPicker === 'function') {
      input.showPicker()
      return
    }
  } catch {
    // Ignore browsers that block showPicker outside a user gesture.
  }
  input.focus()
}

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function parseStartDate(value: string) {
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return value
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function CreateSponsoredCampaignModal({
  open,
  prefill,
  onClose,
}: CreateSponsoredCampaignModalProps) {
  const [routeId, setRouteId] = useState(RECOMMENDED_ROUTES[0].id)
  const [services, setServices] = useState(String(RECOMMENDED_ROUTES[0].services))
  const [clicks, setClicks] = useState(String(RECOMMENDED_ROUTES[0].clicks))
  const [costPerClick, setCostPerClick] = useState(String(RECOMMENDED_ROUTES[0].costPerClick))
  const [startDate, setStartDate] = useState('2026-06-01')
  const [campaignDOJs, setCampaignDOJs] = useState(RECOMMENDED_ROUTES[0].campaignDOJs)

  const selectedRoute = useMemo(
    () => RECOMMENDED_ROUTES.find((route) => route.id === routeId) ?? RECOMMENDED_ROUTES[0],
    [routeId],
  )

  const totalBudget = useMemo(() => {
    const clickCount = Number(clicks)
    const cpc = Number(costPerClick)
    if (!Number.isFinite(clickCount) || !Number.isFinite(cpc)) return 0
    return clickCount * cpc
  }, [clicks, costPerClick])

  const canProceed =
    routeId !== '' &&
    Number(services) > 0 &&
    Number(clicks) > 0 &&
    Number(costPerClick) > 0 &&
    Number(campaignDOJs) > 0 &&
    startDate !== ''

  useEffect(() => {
    if (!open) return

    const route = prefill ?? RECOMMENDED_ROUTES[0]
    setRouteId(route.id)
    setServices(String(route.services))
    setClicks(String(route.clicks))
    setCostPerClick(String(route.costPerClick))
    setCampaignDOJs(route.campaignDOJs)
    setStartDate('2026-06-01')

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [open, prefill, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-sponsored-campaign-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[100dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[92vh] sm:rounded-lg">
        <div className="flex shrink-0 items-center justify-between bg-secondary-800 px-4 py-3 text-ink-inverse sm:px-6">
          <h2 id="create-sponsored-campaign-title" className="text-base font-bold sm:text-lg">
            Create campaign
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-0.5 transition hover:bg-white/15"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden">
          <div className="flex h-full min-h-0 flex-col lg:flex-row">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
              <p className="text-sm text-ink-muted">
                Set up a sponsored listing campaign to boost visibility on search results.
              </p>

              <div className="mt-5 space-y-4">
                <label className="block">
                  <span className="text-sm font-medium text-ink">Route</span>
                  <select
                    value={routeId}
                    onChange={(e) => {
                      const nextRoute =
                        RECOMMENDED_ROUTES.find((route) => route.id === e.target.value) ??
                        RECOMMENDED_ROUTES[0]
                      setRouteId(nextRoute.id)
                      setServices(String(nextRoute.services))
                      setClicks(String(nextRoute.clicks))
                      setCostPerClick(String(nextRoute.costPerClick))
                      setCampaignDOJs(nextRoute.campaignDOJs)
                    }}
                    className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {RECOMMENDED_ROUTES.map((route) => (
                      <option key={route.id} value={route.id}>
                        {route.route}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-medium text-ink">No. of services</span>
                    <input
                      type="number"
                      min={1}
                      value={services}
                      onChange={(e) => setServices(e.target.value)}
                      className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-ink">Expected clicks</span>
                    <input
                      type="number"
                      min={1}
                      value={clicks}
                      onChange={(e) => setClicks(e.target.value)}
                      className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-ink">Cost per click</span>
                    <div className="relative mt-1">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted">
                        ₹
                      </span>
                      <input
                        type="number"
                        min={1}
                        value={costPerClick}
                        onChange={(e) => setCostPerClick(e.target.value)}
                        className="w-full rounded-md border border-secondary-200 bg-surface py-2.5 pl-7 pr-3 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-ink">Total budget</span>
                    <div className="mt-1 rounded-md border border-secondary-200 bg-surface-muted px-3 py-2.5 text-sm font-semibold text-ink">
                      {formatCurrency(totalBudget)}
                    </div>
                    <span className="mt-1 block text-xs text-ink-muted">
                      Calculated as clicks × cost per click
                    </span>
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-ink">Start date</span>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      onClick={(e) => openDatePicker(e.currentTarget)}
                      className={`mt-1 ${DATE_INPUT_CLASS}`}
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-ink">Campaign DOJs</span>
                    <input
                      type="number"
                      min={1}
                      value={campaignDOJs}
                      onChange={(e) => setCampaignDOJs(e.target.value)}
                      className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                    <span className="mt-1 block text-xs text-ink-muted">
                      Number of travel dates covered by this campaign
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <aside className="border-t border-secondary-200 bg-surface-muted px-4 py-5 lg:w-80 lg:shrink-0 lg:border-l lg:border-t-0 lg:px-5">
              <h3 className="text-sm font-bold text-ink">Campaign summary</h3>
              {canProceed ? (
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink-muted">Route</span>
                    <span className="text-right font-medium text-ink">{selectedRoute.route}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink-muted">Services</span>
                    <span className="font-medium text-ink">{services}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink-muted">Clicks</span>
                    <span className="font-medium text-ink">
                      {Number(clicks).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink-muted">Cost per click</span>
                    <span className="font-medium text-ink">{formatCurrency(Number(costPerClick))}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink-muted">Total budget</span>
                    <span className="font-bold text-primary">{formatCurrency(totalBudget)}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink-muted">Start date</span>
                    <span className="font-medium text-ink">{parseStartDate(startDate)}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-ink-muted">Campaign DOJs</span>
                    <span className="font-medium text-ink">{campaignDOJs}</span>
                  </div>
                </div>
              ) : (
                <div className="mt-6 flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50">
                    <MousePointerClick className="h-7 w-7 text-primary" />
                  </div>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
                    Fill in the campaign details to preview your sponsored listing summary here.
                  </p>
                </div>
              )}

              <div className="mt-6 flex items-start gap-2 rounded-lg border border-primary-100 bg-primary-50 px-3 py-2.5">
                <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                  Sponsored listings appear above organic results for the selected route and travel
                  dates.
                </p>
              </div>
            </aside>
          </div>
        </div>

        <div className="shrink-0 flex flex-col-reverse gap-2 border-t border-secondary-200 px-4 py-3 sm:flex-row sm:justify-end sm:gap-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-md px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary-50 sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canProceed}
            onClick={onClose}
            className="w-full rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-secondary-300 sm:w-auto"
          >
            Proceed
          </button>
        </div>
      </div>
    </div>
  )
}

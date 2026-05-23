import {
  ArrowUp,
  ClipboardList,
  Info,
  Percent,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import {
  RECOMMENDED_DEALS,
  RECOMMENDED_DEALS_PREVIEW_COUNT,
  SUMMARY_PERIOD_OPTIONS,
  type RecommendedDeal,
} from '../../data/myDealsMock.ts'
import PeriodDropdown from './PeriodDropdown.tsx'
import ReviewCreateDealModal from './ReviewCreateDealModal.tsx'

function NewBadge() {
  return (
    <span className="rounded-sm bg-success px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-ink-inverse">
      New
    </span>
  )
}

export default function PerformanceTab() {
  const [period, setPeriod] = useState<string>(SUMMARY_PERIOD_OPTIONS[1])
  const [selectedDeal, setSelectedDeal] = useState<RecommendedDeal | null>(null)
  const [showAllDeals, setShowAllDeals] = useState(false)

  const visibleDeals = showAllDeals
    ? RECOMMENDED_DEALS
    : RECOMMENDED_DEALS.slice(0, RECOMMENDED_DEALS_PREVIEW_COUNT)
  const hasMoreDeals = RECOMMENDED_DEALS.length > RECOMMENDED_DEALS_PREVIEW_COUNT

  return (
    <>
      <ReviewCreateDealModal
        deal={selectedDeal}
        onClose={() => setSelectedDeal(null)}
      />
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">Summary</h2>
          <PeriodDropdown
            value={period}
            options={SUMMARY_PERIOD_OPTIONS}
            onChange={setPeriod}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-lg border border-secondary-200 bg-surface px-6 py-10 text-center shadow-soft">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-warning-light">
              <Percent className="h-6 w-6 text-warning" strokeWidth={1.75} />
            </div>
            <h3 className="text-sm font-bold text-ink">Offer usage</h3>
            <div className="mt-4 flex items-start gap-2 text-sm text-ink-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
              <p>No offer metrics for the selected period.</p>
            </div>
          </div>
          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-lg border border-secondary-200 bg-surface px-6 py-10 text-center shadow-soft">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-warning-light">
              <ClipboardList className="h-6 w-6 text-warning" strokeWidth={1.75} />
            </div>
            <h3 className="text-sm font-bold text-ink">
              Last Minute MY Deal boost summary
            </h3>
            <div className="mt-4 flex items-start gap-2 text-sm text-ink-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
              <p>
                No last minute MY Deal campaigns with discount 10% or above were
                created in last 30 days.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-ink">
            <span className="text-primary">★</span>
            Recommended MY Deals for you
          </h2>
          <NewBadge />
        </div>
        <button
          type="button"
          className="mt-1 block text-sm font-medium text-primary hover:underline"
        >
          Last-minute (Boost up to 65 ranks)
        </button>
        <p className="mt-4 text-sm font-semibold text-ink">
          Last-minute recommended MY Deals ({RECOMMENDED_DEALS.length} services)
        </p>

        <div className="mt-3 hidden overflow-hidden rounded-t-lg border border-b-0 border-secondary-200 bg-secondary-100 lg:grid lg:grid-cols-[minmax(200px,2fr)_repeat(4,minmax(100px,1fr))_minmax(140px,1fr)]">
          {[
            'Services',
            'Offer starts (Before departure)',
            'Occupancy less than',
            'Discount',
            'Rank boost',
            '',
          ].map((col) => (
            <div
              key={col || 'action'}
              className="px-4 py-2.5 text-xs font-semibold text-ink-muted"
            >
              {col}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {visibleDeals.map((deal) => (
            <div
              key={deal.id}
              className="rounded-lg border border-primary-100 bg-surface p-4 shadow-soft lg:grid lg:grid-cols-[minmax(200px,2fr)_repeat(4,minmax(100px,1fr))_minmax(140px,1fr)] lg:items-center lg:gap-0 lg:p-0"
            >
              <div className="border-b border-secondary-100 px-4 py-3 lg:border-b-0">
                <p className="text-sm font-bold text-ink">
                  {deal.time}, {deal.route}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-ink-muted">
                  <Star className="h-3 w-3 fill-warning text-warning" />
                  {deal.rating} {deal.busType}
                </p>
              </div>
              <div className="flex justify-between border-b border-secondary-100 px-4 py-2 lg:block lg:border-b-0 lg:py-3">
                <span className="text-xs text-ink-muted lg:hidden">Offer starts</span>
                <span className="text-sm text-ink">{deal.offerStarts}</span>
              </div>
              <div className="flex justify-between border-b border-secondary-100 px-4 py-2 lg:block lg:border-b-0 lg:py-3">
                <span className="text-xs text-ink-muted lg:hidden">Occupancy</span>
                <span className="text-sm text-ink">{deal.occupancyLessThan}</span>
              </div>
              <div className="flex justify-between border-b border-secondary-100 px-4 py-2 lg:block lg:border-b-0 lg:py-3">
                <span className="text-xs text-ink-muted lg:hidden">Discount</span>
                <span className="text-sm text-ink">{deal.discount}</span>
              </div>
              <div className="flex justify-between px-4 py-2 lg:block lg:py-3">
                <span className="text-xs text-ink-muted lg:hidden">Rank boost</span>
                <span className="inline-flex items-center gap-0.5 text-sm font-semibold text-success">
                  <ArrowUp className="h-3.5 w-3.5" />
                  {deal.rankBoost}
                </span>
              </div>
              <div className="px-4 py-3 lg:text-right">
                <button
                  type="button"
                  onClick={() => setSelectedDeal(deal)}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Review &amp; create deal
                </button>
              </div>
            </div>
          ))}
        </div>

        {hasMoreDeals && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setShowAllDeals((current) => !current)}
              className="text-sm font-semibold text-primary hover:underline"
            >
              {showAllDeals ? 'Show less' : 'View All'}
            </button>
          </div>
        )}
      </section>
    </>
  )
}

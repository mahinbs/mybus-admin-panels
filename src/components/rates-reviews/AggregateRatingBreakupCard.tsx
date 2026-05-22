import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import {
  RATING_BREAKUP,
  RATING_DATE_RANGES,
} from '../../data/ratesReviewsMock.ts'
import { StarRow } from './StarRating.tsx'

export default function AggregateRatingBreakupCard() {
  const [dateRange, setDateRange] = useState<string>(RATING_DATE_RANGES[0])
  const [rangeOpen, setRangeOpen] = useState(false)

  return (
    <section className="rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">Aggregate rating breakup</h2>
        <div className="relative">
          <button
            type="button"
            onClick={() => setRangeOpen((o) => !o)}
            className="flex items-center gap-1 rounded border border-secondary-200 bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-primary-200"
          >
            {dateRange}
            <ChevronDown className="h-3.5 w-3.5 text-ink-muted" />
          </button>
          {rangeOpen && (
            <>
              <button
                type="button"
                className="fixed inset-0 z-10"
                aria-label="Close"
                onClick={() => setRangeOpen(false)}
              />
              <ul className="absolute right-0 z-20 mt-1 min-w-[140px] rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                {RATING_DATE_RANGES.map((range) => (
                  <li key={range}>
                    <button
                      type="button"
                      onClick={() => {
                        setDateRange(range)
                        setRangeOpen(false)
                      }}
                      className={`w-full px-3 py-2 text-left text-xs hover:bg-surface-muted ${
                        dateRange === range ? 'font-semibold text-primary' : 'text-ink'
                      }`}
                    >
                      {range}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="mb-4 flex items-center gap-3">
          <span className="text-3xl font-bold text-ink">
            {RATING_BREAKUP.average.toFixed(1)}
          </span>
          <StarRow value={RATING_BREAKUP.average} size="md" />
          <span className="text-sm text-ink-muted">
            <span className="font-semibold text-ink">{RATING_BREAKUP.totalReviews}</span>{' '}
            users
          </span>
        </div>

        <ul className="space-y-2.5">
          {RATING_BREAKUP.stars.map((row) => (
            <li key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-12 shrink-0 font-medium text-ink">{row.stars} star</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary-100">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${row.percent}%` }}
                />
              </div>
              <span className="w-10 shrink-0 text-right font-semibold text-ink">
                {row.percent}%
              </span>
              <span className="w-8 shrink-0 text-right text-ink-muted">({row.count})</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { Users } from 'lucide-react'
import {
  getServiceRatingBreakup,
  type RatedService,
} from '../../data/ratesReviewsMock.ts'
import { StarRow } from './StarRating.tsx'

type ServiceRatingSummaryCardProps = {
  service: RatedService
}

export default function ServiceRatingSummaryCard({ service }: ServiceRatingSummaryCardProps) {
  const breakup = getServiceRatingBreakup(service)

  return (
    <section className="rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="border-b border-secondary-100 px-4 py-3">
        <p className="text-xs text-ink-muted">Data from last 180 days</p>
      </div>

      <div className="px-4 py-4">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="text-4xl font-bold text-ink">{breakup.average.toFixed(1)}</span>
          <StarRow value={breakup.average} size="md" />
          <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
            <Users className="h-4 w-4" />
            <span className="font-semibold text-ink">{breakup.totalReviews}</span>
          </span>
        </div>

        <ul className="space-y-2.5">
          {breakup.stars.map((row) => (
            <li key={row.stars} className="flex items-center gap-2 text-xs sm:gap-3">
              <span className="w-10 shrink-0 font-medium text-ink sm:w-12">{row.stars} star</span>
              <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-secondary-100">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${row.percent}%` }}
                />
              </div>
              <span className="w-10 shrink-0 text-right font-semibold text-ink">
                {row.percent}%
              </span>
              <span className="hidden w-8 shrink-0 text-right text-ink-muted sm:inline">
                ({row.count})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

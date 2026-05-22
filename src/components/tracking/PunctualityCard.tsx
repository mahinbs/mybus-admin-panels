import { PUNCTUALITY_STATS } from '../../data/trackingMock.ts'
import TrackingCardFooter from './TrackingCardFooter.tsx'

export default function PunctualityCard() {
  const { delayedServices, delayedDroppingPoints, paxAffected } = PUNCTUALITY_STATS

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">Punctuality</h2>
        <p className="text-xs text-ink-muted">Last 7 days</p>
      </div>

      <div className="grid gap-6 px-6 py-8 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium text-ink-muted">Delayed services</p>
          <p className="mt-1 text-3xl font-bold text-danger">
            {delayedServices.value}{' '}
            <span className="text-xl text-ink-muted">/ {delayedServices.total}</span>
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-ink-muted">Delayed dropping points</p>
          <p className="mt-1 text-3xl font-bold text-danger">
            {delayedDroppingPoints.value}{' '}
            <span className="text-xl text-ink-muted">/ {delayedDroppingPoints.total}</span>
          </p>
        </div>
      </div>

      <TrackingCardFooter
        message={`${paxAffected} pax affected`}
        actionLabel="Download report"
      />
    </article>
  )
}

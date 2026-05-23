import { GEOCODING_ROWS } from '../../data/trackingMock.ts'
import TrackingCardFooter from './TrackingCardFooter.tsx'

function GeoProgressRow({
  label,
  left,
  leftPct,
  right,
  rightPct,
  alert,
}: {
  label: string
  left: number
  leftPct: number
  right: number
  rightPct: number
  alert: string
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-ink">{label}</p>
      <div className="relative h-6 overflow-hidden rounded bg-success-light">
        <div
          className="absolute inset-y-0 left-0 rounded bg-success/40"
          style={{ width: `${rightPct}%` }}
        />
        <div className="relative flex h-full items-center justify-between px-2 text-[10px] font-semibold text-ink">
          <span>
            {left} ({leftPct}%)
          </span>
          <span>
            {right} ({rightPct}%)
          </span>
        </div>
      </div>
      <p className="rounded bg-secondary-900 px-2.5 py-1.5 text-[10px] leading-snug text-ink-inverse">
        {alert}
      </p>
    </div>
  )
}

export default function GeocodingCard() {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">Geocoding</h2>
        <p className="text-xs text-ink-muted">Geocoding status</p>
      </div>

      <div className="space-y-5 px-4 py-4">
        {GEOCODING_ROWS.map((row) => (
          <GeoProgressRow
            key={row.id}
            label={row.label}
            left={row.left}
            leftPct={row.leftPct}
            right={row.right}
            rightPct={row.rightPct}
            alert={row.alert}
          />
        ))}
      </div>

      <TrackingCardFooter
        message="Review geocoding gaps"
        actionLabel="View Details"
        showAlertIcon
        actionTo="/tracking/geo-coding"
      />
    </article>
  )
}

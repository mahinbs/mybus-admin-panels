import { Clock, MapPin, User } from 'lucide-react'
import type { ArrivalStop } from '../../data/arrivalReportsMock.ts'

const toneClass = {
  early: 'text-success',
  late: 'text-danger',
  neutral: 'text-success',
  warning: 'text-warning',
} as const

export default function ArrivalStopTimeline({ stops }: { stops: ArrivalStop[] }) {
  return (
    <ul className="divide-y divide-secondary-100">
      {stops.map((stop, index) => (
        <li key={stop.id} className="flex gap-3 px-4 py-4">
          <div className="flex flex-col items-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-primary">
              <MapPin className="h-4 w-4" strokeWidth={2} />
            </span>
            {index < stops.length - 1 && (
              <span className="mt-1 w-px flex-1 min-h-[24px] bg-secondary-200" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-bold text-ink">{stop.name}</p>
                <p className="text-xs text-ink-muted">{stop.subtitle}</p>
              </div>
              <div className="text-right">
                <p className="flex items-center justify-end gap-1 text-sm font-medium text-ink">
                  <Clock className="h-3.5 w-3.5 text-ink-muted" />
                  {stop.time}
                </p>
                <p className={`text-xs font-semibold ${toneClass[stop.statusTone]}`}>
                  {stop.statusLabel}
                </p>
              </div>
            </div>
          </div>
          <User className="h-4 w-4 shrink-0 text-ink-muted" />
        </li>
      ))}
    </ul>
  )
}

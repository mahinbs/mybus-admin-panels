import { Check, X } from 'lucide-react'
import { useEffect } from 'react'
import type { GpsServiceRow } from '../../data/gpsIconsMock.ts'
import { GPS_HISTORY_DAYS, GPS_HISTORY_RANGE_LABEL } from '../../data/gpsIconsMock.ts'

type GpsStatusHistoryModalProps = {
  row: GpsServiceRow | null
  onClose: () => void
}

export default function GpsStatusHistoryModal({ row, onClose }: GpsStatusHistoryModalProps) {
  useEffect(() => {
    if (!row) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [row, onClose])

  if (!row) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gps-history-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg overflow-hidden rounded-lg bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
        <div className="flex items-start justify-between gap-3 bg-primary-800 px-4 py-3 text-ink-inverse">
          <h2 id="gps-history-title" className="pr-2 text-sm font-bold leading-snug">
            GPS Status History for {row.time} {row.route}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded p-0.5 transition hover:bg-white/15"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="text-sm font-bold text-ink">{GPS_HISTORY_RANGE_LABEL}</p>
          <div className="mt-5 grid grid-cols-7 gap-2 text-center">
            {GPS_HISTORY_DAYS.map((day) => (
              <div key={day} className="flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-ink">{day}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success">
                  <Check className="h-4 w-4 text-ink-inverse" strokeWidth={3} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-secondary-100 px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-primary px-6 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
          >
            Okay
          </button>
        </div>
      </div>
    </div>
  )
}

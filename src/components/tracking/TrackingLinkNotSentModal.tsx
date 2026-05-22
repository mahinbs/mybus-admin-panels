import { X } from 'lucide-react'
import { useEffect } from 'react'
import type { SmsServiceRow } from '../../data/smsTrackingMock.ts'
import { getPassengersForService } from '../../data/smsTrackingMock.ts'

type TrackingLinkNotSentModalProps = {
  row: SmsServiceRow | null
  onClose: () => void
}

export default function TrackingLinkNotSentModal({
  row,
  onClose,
}: TrackingLinkNotSentModalProps) {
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

  const passengers = getPassengersForService(row)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sms-not-sent-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
        <div className="flex items-start justify-between gap-3 bg-secondary-800 px-4 py-3 text-ink-inverse">
          <h2 id="sms-not-sent-title" className="pr-2 text-sm font-bold leading-snug">
            Tracking link not sent - {row.time} {row.route}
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

        <div className="overflow-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                <th className="px-4 py-3">Passenger</th>
                <th className="px-4 py-3">Mobile No</th>
                <th className="px-4 py-3">PNR</th>
                <th className="px-4 py-3">Boarding point</th>
                <th className="px-4 py-3">Reason</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map((pax) => (
                <tr
                  key={pax.id}
                  className="border-b border-secondary-100 last:border-0"
                >
                  <td className="px-4 py-3 font-medium text-ink">{pax.name}</td>
                  <td className="max-w-[200px] truncate px-4 py-3 font-mono text-xs text-ink-muted">
                    {pax.mobileNo}
                  </td>
                  <td className="px-4 py-3 text-ink">{pax.pnr}</td>
                  <td className="px-4 py-3 text-ink">{pax.boardingPoint}</td>
                  <td className="px-4 py-3">
                    <span className="inline-block rounded bg-danger-light px-2 py-0.5 text-xs font-semibold text-danger">
                      {pax.reason}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

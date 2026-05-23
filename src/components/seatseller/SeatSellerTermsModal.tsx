import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SEATSELLER_TERMS } from '../../data/seatsellerMock.ts'

type SeatSellerTermsModalProps = {
  open: boolean
  onClose: () => void
  onAccept: () => void
}

export default function SeatSellerTermsModal({
  open,
  onClose,
  onAccept,
}: SeatSellerTermsModalProps) {
  const [agreed, setAgreed] = useState(false)

  useEffect(() => {
    if (!open) {
      setAgreed(false)
      return
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const handleAccept = () => {
    if (!agreed) return
    onAccept()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="seatseller-terms-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-secondary-200 px-4 py-4 sm:px-6">
          <div className="min-w-0 pr-6">
            <h2 id="seatseller-terms-title" className="text-lg font-bold text-ink sm:text-xl">
              Terms &amp; Conditions
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              SeatSeller Travel Agents program enrollment
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded p-1 text-ink-muted transition hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6">
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ink">
            {SEATSELLER_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ol>
        </div>

        <div className="border-t border-secondary-200 px-4 py-4 sm:px-6">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-secondary-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-ink">
              I have read and agree to the terms and conditions for the SeatSeller Travel Agents
              program.
            </span>
          </label>

          <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-md border border-secondary-200 px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-surface-muted sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!agreed}
              onClick={handleAccept}
              className="w-full rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted sm:w-auto"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

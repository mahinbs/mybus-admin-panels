import { AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'

export default function TrackingCardFooter({
  message,
  actionLabel,
  showAlertIcon = false,
}: {
  message: ReactNode
  actionLabel: string
  showAlertIcon?: boolean
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-warning/20 bg-warning-light/60 px-4 py-2.5">
      <span className="flex items-center gap-1.5 text-xs font-medium text-ink">
        {showAlertIcon && (
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-warning" strokeWidth={2} />
        )}
        {message}
      </span>
      <button
        type="button"
        className="text-xs font-semibold text-primary hover:underline"
      >
        {actionLabel}
      </button>
    </div>
  )
}

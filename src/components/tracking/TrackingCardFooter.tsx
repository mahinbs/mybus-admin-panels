import { AlertTriangle } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import TodaysAssignmentStatusModal from './TodaysAssignmentStatusModal.tsx'

export default function TrackingCardFooter({
  message,
  actionLabel,
  showAlertIcon = false,
  showAssignmentModal = false,
  actionTo,
  onActionClick,
}: {
  message: ReactNode
  actionLabel: string
  showAlertIcon?: boolean
  showAssignmentModal?: boolean
  actionTo?: string
  onActionClick?: () => void
}) {
  const [assignmentModalOpen, setAssignmentModalOpen] = useState(false)

  const handleActionClick = () => {
    if (showAssignmentModal) {
      setAssignmentModalOpen(true)
      return
    }
    onActionClick?.()
  }

  const actionClassName = 'text-xs font-semibold text-primary hover:underline'

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-warning/20 bg-warning-light/60 px-4 py-2.5">
        <span className="flex items-center gap-1.5 text-xs font-medium text-ink">
          {showAlertIcon && (
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-warning" strokeWidth={2} />
          )}
          {message}
        </span>
        {actionTo ? (
          <Link to={actionTo} className={actionClassName}>
            {actionLabel}
          </Link>
        ) : (
          <button type="button" onClick={handleActionClick} className={actionClassName}>
            {actionLabel}
          </button>
        )}
      </div>

      {showAssignmentModal && (
        <TodaysAssignmentStatusModal
          open={assignmentModalOpen}
          onClose={() => setAssignmentModalOpen(false)}
        />
      )}
    </>
  )
}

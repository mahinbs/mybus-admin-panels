import { Copy, Download, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { UNASSIGNED_SERVICES_TODAY } from '../../data/trackingMock.ts'

type TodaysAssignmentStatusModalProps = {
  open: boolean
  onClose: () => void
}

export default function TodaysAssignmentStatusModal({
  open,
  onClose,
}: TodaysAssignmentStatusModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    if (!open) {
      setCopiedId(null)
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

  const handleCopy = async (route: string, id: string) => {
    try {
      await navigator.clipboard.writeText(route)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId(null), 1500)
    } catch {
      setCopiedId(null)
    }
  }

  const handleDownload = () => {
    const header = 'Route,Service Code,Start Time,Pax Affected\n'
    const rows = UNASSIGNED_SERVICES_TODAY.map(
      (row) =>
        `"${row.route}","${row.serviceCode}","${row.startTime}",${row.paxAffected}`,
    ).join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'todays-assignment-status.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assignment-status-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-lg">
        <div className="flex items-start justify-between gap-3 bg-secondary-800 px-4 py-3 text-ink-inverse">
          <h2 id="assignment-status-title" className="text-sm font-bold sm:text-base">
            Today&apos;s assignment status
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

        <div className="flex flex-col gap-2 border-b border-secondary-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink">
            Services yet to depart{' '}
            <span className="font-semibold text-ink-muted">
              {UNASSIGNED_SERVICES_TODAY.length} Results
            </span>
          </p>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:underline sm:self-auto"
          >
            <Download className="h-4 w-4" strokeWidth={2} />
            Download report
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="hidden sm:block">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">Services not assigned</th>
                  <th className="px-4 py-3">Service start time</th>
                  <th className="px-4 py-3">Pax affected</th>
                </tr>
              </thead>
              <tbody>
                {UNASSIGNED_SERVICES_TODAY.map((row) => (
                  <tr key={row.id} className="border-b border-secondary-100 last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        <div>
                          <p className="font-semibold text-ink">{row.route}</p>
                          <p className="text-xs text-ink-muted">{row.serviceCode}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(row.route, row.id)}
                          className="mt-0.5 shrink-0 rounded p-1 text-primary hover:bg-primary-50"
                          aria-label={`Copy ${row.route}`}
                          title={copiedId === row.id ? 'Copied' : 'Copy route'}
                        >
                          <Copy className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink">{row.startTime}</td>
                    <td className="px-4 py-3 font-medium text-ink">{row.paxAffected}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-secondary-100 sm:hidden">
            {UNASSIGNED_SERVICES_TODAY.map((row) => (
              <li key={row.id} className="space-y-2 px-4 py-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-ink">{row.route}</p>
                      <button
                        type="button"
                        onClick={() => handleCopy(row.route, row.id)}
                        className="shrink-0 rounded p-1 text-primary hover:bg-primary-50"
                        aria-label={`Copy ${row.route}`}
                      >
                        <Copy className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </div>
                    <p className="mt-0.5 break-all text-xs text-ink-muted">{row.serviceCode}</p>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <dt className="text-ink-muted">Service start time</dt>
                    <dd className="mt-0.5 font-medium text-ink">{row.startTime}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Pax affected</dt>
                    <dd className="mt-0.5 font-medium text-ink">{row.paxAffected}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end border-t border-secondary-100 px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto"
          >
            Okay
          </button>
        </div>
      </div>
    </div>
  )
}

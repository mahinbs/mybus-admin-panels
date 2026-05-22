import { Clock } from 'lucide-react'
import type { ArrivalPassenger } from '../../data/arrivalReportsMock.ts'

type ArrivalPassengersTableProps = {
  passengers: ArrivalPassenger[]
  selectedIds: Set<string>
  onToggle: (id: string) => void
  onToggleAll: () => void
}

export default function ArrivalPassengersTable({
  passengers,
  selectedIds,
  onToggle,
  onToggleAll,
}: ArrivalPassengersTableProps) {
  const allSelected =
    passengers.length > 0 && passengers.every((p) => selectedIds.has(p.id))
  const someSelected = passengers.some((p) => selectedIds.has(p.id))

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
            <th className="px-4 py-3">
              <input
                type="checkbox"
                className="rounded border-secondary-300 text-primary focus:ring-primary"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected && !allSelected
                }}
                onChange={onToggleAll}
                aria-label="Select all passengers"
              />
            </th>
            <th className="px-4 py-3">Passengers</th>
            <th className="px-4 py-3">Mobile</th>
            <th className="px-4 py-3">Boarding Point</th>
            <th className="px-4 py-3">Tracking link SMS</th>
            <th className="px-4 py-3">Previous BP left SMS</th>
          </tr>
        </thead>
        <tbody>
          {passengers.map((pax) => (
            <tr
              key={pax.id}
              className={`border-b border-secondary-100 last:border-0 ${
                selectedIds.has(pax.id) ? 'bg-primary-50/50' : ''
              }`}
            >
              <td className="px-4 py-3">
                <input
                  type="checkbox"
                  className="rounded border-secondary-300 text-primary focus:ring-primary"
                  checked={selectedIds.has(pax.id)}
                  onChange={() => onToggle(pax.id)}
                  aria-label={`Select ${pax.name}`}
                />
              </td>
              <td className="px-4 py-3 font-medium text-ink">{pax.name}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span className="max-w-[140px] truncate">{pax.mobile}</span>
                </span>
              </td>
              <td className="px-4 py-3 text-ink">{pax.boardingPoint}</td>
              <td className="px-4 py-3 text-ink-muted">{pax.trackingSms}</td>
              <td className="px-4 py-3 text-ink-muted">{pax.prevBpSms}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

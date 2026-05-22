import { useMemo, useState } from 'react'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import { PLATFORM_COMPLAINTS, type PlatformComplaint } from '../../data/superAdmin/complaintsMock.ts'

const STATUS_FILTERS = ['All', 'Open', 'In Progress', 'Resolved'] as const

function ComplaintStatusBadge({ status }: { status: PlatformComplaint['status'] }) {
  const styles = {
    Open: 'bg-danger-light text-danger',
    'In Progress': 'bg-warning-light text-warning',
    Resolved: 'bg-success-light text-success',
  }
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  )
}

export default function SuperAdminComplaintsPage() {
  const [complaints, setComplaints] = useState(PLATFORM_COMPLAINTS)
  const [filter, setFilter] = useState<(typeof STATUS_FILTERS)[number]>('All')

  const rows = useMemo(() => {
    if (filter === 'All') return complaints
    return complaints.filter((c) => c.status === filter)
  }, [complaints, filter])

  const updateStatus = (id: string, status: PlatformComplaint['status']) => {
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)))
  }

  return (
    <SuperAdminPageShell
      title="Complaints"
      subtitle="Passenger complaints escalated across operators"
    >
      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              filter === f
                ? 'bg-secondary-900 text-ink-inverse'
                : 'bg-surface border border-secondary-200 text-ink-muted'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <section className="overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
        <ul className="divide-y divide-secondary-100">
          {rows.map((c) => (
            <li
              key={c.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="font-semibold text-ink">
                  {c.id} · {c.pnr}
                </p>
                <p className="text-sm text-ink-muted">
                  {c.operatorName} — {c.route}
                </p>
                <p className="text-xs text-ink-muted">
                  {c.category} · Raised {c.raisedOn}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ComplaintStatusBadge status={c.status} />
                {c.status !== 'Resolved' && (
                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(
                        c.id,
                        c.status === 'Open' ? 'In Progress' : 'Resolved',
                      )
                    }
                    className="rounded-md border border-secondary-900 px-3 py-1.5 text-xs font-bold text-secondary-900"
                  >
                    {c.status === 'Open' ? 'Assign' : 'Resolve'}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </SuperAdminPageShell>
  )
}

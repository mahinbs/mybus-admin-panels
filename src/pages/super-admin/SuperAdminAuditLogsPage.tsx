import { Download, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import { AUDIT_LOGS } from '../../data/superAdmin/auditLogsMock.ts'

export default function SuperAdminAuditLogsPage() {
  const [search, setSearch] = useState('')

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return AUDIT_LOGS
    return AUDIT_LOGS.filter(
      (log) =>
        log.actor.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q) ||
        log.entity.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q),
    )
  }, [search])

  return (
    <SuperAdminPageShell
      title="Audit logs"
      subtitle="Immutable record of platform administration actions"
      action={
        <button
          type="button"
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-secondary-200 bg-surface px-4 text-sm font-bold text-ink sm:w-auto"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      }
    >
      <section className="overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
        <div className="border-b border-secondary-200 px-3 py-3 sm:px-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actor, action, entity"
              className="h-10 w-full rounded-md border border-secondary-200 pl-9 pr-3 text-sm outline-none focus:border-secondary-900 focus:ring-1 focus:ring-secondary-900"
            />
          </div>
        </div>

        <ul className="divide-y divide-secondary-100">
          {rows.map((log) => (
            <li key={log.id} className="p-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold text-ink">
                    {log.action} — {log.entity}
                  </p>
                  <p className="text-sm text-ink-muted">{log.details}</p>
                </div>
                <p className="shrink-0 text-xs text-ink-muted">{log.timestamp}</p>
              </div>
              <p className="mt-1 text-xs font-medium text-secondary-900">By {log.actor}</p>
            </li>
          ))}
        </ul>
      </section>
    </SuperAdminPageShell>
  )
}

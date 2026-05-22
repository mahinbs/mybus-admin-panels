import { Check, ChevronLeft, ChevronRight, Filter, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import OperatorStatusBadge from '../../components/super-admin/OperatorStatusBadge.tsx'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import {
  BUS_OPERATORS,
  OPERATOR_STATUS_FILTERS,
  type BusOperator,
  type OperatorStatus,
} from '../../data/superAdmin/operatorsMock.ts'

type SuperAdminOperatorsPageProps = {
  pendingOnly?: boolean
}

export default function SuperAdminOperatorsPage({ pendingOnly = false }: SuperAdminOperatorsPageProps) {
  const location = useLocation()
  const isPendingRoute = location.pathname.endsWith('/pending') || pendingOnly

  const [operators, setOperators] = useState<BusOperator[]>(BUS_OPERATORS)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>(isPendingRoute ? 'Pending' : 'All')
  const [page, setPage] = useState(1)
  const pageSize = 8

  const filtered = useMemo(() => {
    let rows = operators
    if (isPendingRoute) {
      rows = rows.filter((o) => o.status === 'Pending')
    } else if (statusFilter !== 'All') {
      rows = rows.filter((o) => o.status === statusFilter)
    }
    const q = searchQuery.trim().toLowerCase()
    if (!q) return rows
    return rows.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        o.operatorId.includes(q) ||
        o.email.toLowerCase().includes(q) ||
        o.state.toLowerCase().includes(q),
    )
  }, [operators, searchQuery, statusFilter, isPendingRoute])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)
  const rangeStart = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1
  const rangeEnd = Math.min(safePage * pageSize, filtered.length)

  const approve = (id: string) => {
    setOperators((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'Active' as OperatorStatus } : o)),
    )
  }

  const suspend = (id: string) => {
    setOperators((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'Suspended' as OperatorStatus } : o)),
    )
  }

  return (
    <SuperAdminPageShell
      title={isPendingRoute ? 'Pending approval' : 'All operators'}
      subtitle={
        isPendingRoute
          ? 'Review and activate new bus operator registrations'
          : 'Manage registered bus operators on the platform'
      }
      action={
        !isPendingRoute ? (
          <button
            type="button"
            className="inline-flex h-10 w-full items-center justify-center rounded-md border border-secondary-900 bg-secondary-900 px-4 text-sm font-bold text-ink-inverse hover:bg-secondary-800 sm:w-auto"
          >
            Export list
          </button>
        ) : undefined
      }
    >
      <section className="overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
        <div className="flex flex-col gap-3 border-b border-secondary-200 px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
          <p className="text-sm text-ink-muted">
            Showing {rangeStart} to {rangeEnd} of {filtered.length} operators
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {!isPendingRoute && (
              <div className="flex flex-wrap gap-1">
                {OPERATOR_STATUS_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setStatusFilter(f)
                      setPage(1)
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      statusFilter === f
                        ? 'bg-secondary-900 text-ink-inverse'
                        : 'bg-surface-muted text-ink-muted hover:text-ink'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
            <div className="relative min-w-0 flex-1 sm:min-w-[260px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPage(1)
                }}
                placeholder="Search name, ID, email, state"
                className="h-10 w-full rounded-md border border-secondary-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-secondary-900 focus:ring-1 focus:ring-secondary-900"
              />
            </div>
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-secondary-200 px-3 text-sm font-medium text-ink hover:bg-surface-muted"
            >
              <Filter className="h-4 w-4" />
              Filter
            </button>
          </div>
        </div>

        <ul className="divide-y divide-secondary-100 md:hidden">
          {pageRows.map((op) => (
            <li key={op.id} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-ink">{op.name}</p>
                  <p className="text-xs text-ink-muted">ID {op.operatorId}</p>
                </div>
                <OperatorStatusBadge status={op.status} />
              </div>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-muted">State</dt>
                  <dd>{op.state}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Services</dt>
                  <dd>{op.services}</dd>
                </div>
              </dl>
              {op.status === 'Pending' && (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => approve(op.id)}
                    className="flex-1 rounded-md bg-success py-2 text-xs font-bold text-ink-inverse"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => suspend(op.id)}
                    className="flex-1 rounded-md border border-danger py-2 text-xs font-bold text-danger"
                  >
                    Reject
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-secondary-200 bg-surface-muted/60 text-xs font-semibold uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3">Operator</th>
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Services</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {pageRows.map((op) => (
                <tr key={op.id} className="hover:bg-surface-muted/40">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{op.name}</p>
                    <p className="text-xs text-ink-muted">ID {op.operatorId}</p>
                  </td>
                  <td className="px-4 py-3">{op.state}</td>
                  <td className="px-4 py-3">
                    <p className="text-xs">{op.email}</p>
                    <p className="text-xs text-ink-muted">{op.phone}</p>
                  </td>
                  <td className="px-4 py-3">{op.services}</td>
                  <td className="px-4 py-3">
                    <OperatorStatusBadge status={op.status} />
                  </td>
                  <td className="px-4 py-3">
                    {op.status === 'Pending' ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => approve(op.id)}
                          className="inline-flex items-center gap-1 rounded-md bg-success px-2 py-1 text-xs font-bold text-ink-inverse"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => suspend(op.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-danger px-2 py-1 text-xs font-bold text-danger"
                        >
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="text-xs font-medium text-secondary-900 hover:underline"
                      >
                        View details
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-secondary-200 px-4 py-3">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 rounded-md border border-secondary-200 px-3 py-1.5 text-sm disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>
          <span className="text-sm text-ink-muted">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 rounded-md border border-secondary-200 px-3 py-1.5 text-sm disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </SuperAdminPageShell>
  )
}

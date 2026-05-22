import { useMemo, useState } from 'react'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import { PLATFORM_AGREEMENTS, type PlatformAgreement } from '../../data/superAdmin/agreementsMock.ts'

const STATUS_FILTERS = ['All', 'Pending', 'Active', 'Expired'] as const

function AgreementStatusBadge({ status }: { status: PlatformAgreement['status'] }) {
  const styles = {
    Pending: 'bg-warning-light text-warning',
    Active: 'bg-success-light text-success',
    Expired: 'bg-secondary-100 text-ink-muted',
  }
  return (
    <span className={`rounded-full h-fit w-fit px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  )
}

export default function SuperAdminAgreementsPage() {
  const [filter, setFilter] = useState<(typeof STATUS_FILTERS)[number]>('All')

  const rows = useMemo(() => {
    if (filter === 'All') return PLATFORM_AGREEMENTS
    return PLATFORM_AGREEMENTS.filter((a) => a.status === filter)
  }, [filter])

  return (
    <SuperAdminPageShell
      title="Agreements"
      subtitle="Platform service agreements and amendments per operator"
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
        <ul className="divide-y divide-secondary-100 md:hidden">
          {rows.map((agr) => (
            <li key={agr.id} className="p-4">
              <div className="flex justify-between gap-2">
                <p className="font-semibold text-ink">{agr.title}</p>
                <AgreementStatusBadge status={agr.status} />
              </div>
              <p className="mt-1 text-sm text-ink-muted">{agr.operatorName}</p>
              <p className="text-xs text-ink-muted">
                Valid till {agr.validTill} · Submitted {agr.submittedOn}
              </p>
              {agr.status === 'Pending' && (
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="flex-1 rounded-md bg-secondary-900 py-2 text-xs font-bold text-ink-inverse"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="flex-1 rounded-md border border-secondary-200 py-2 text-xs font-bold"
                  >
                    Request changes
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b border-secondary-200 bg-surface-muted/60 text-xs font-semibold uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3">Agreement</th>
                <th className="px-4 py-3">Operator</th>
                <th className="px-4 py-3">Valid till</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {rows.map((agr) => (
                <tr key={agr.id}>
                  <td className="px-4 py-3 font-medium">{agr.title}</td>
                  <td className="px-4 py-3">
                    {agr.operatorName}
                    <span className="block text-xs text-ink-muted">ID {agr.operatorId}</span>
                  </td>
                  <td className="px-4 py-3">{agr.validTill}</td>
                  <td className="px-4 py-3">{agr.submittedOn}</td>
                  <td className="px-4 py-3">
                    <AgreementStatusBadge status={agr.status} />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="text-xs font-semibold text-secondary-900 hover:underline"
                    >
                      {agr.status === 'Pending' ? 'Review' : 'View PDF'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SuperAdminPageShell>
  )
}

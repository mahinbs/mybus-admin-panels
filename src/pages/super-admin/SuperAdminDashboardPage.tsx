import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import OperatorStatusBadge from '../../components/super-admin/OperatorStatusBadge.tsx'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import SuperAdminStatCard from '../../components/super-admin/SuperAdminStatCard.tsx'
import {
  PLATFORM_ALERTS,
  RECENT_OPERATORS,
  SUPER_ADMIN_STATS,
} from '../../data/superAdmin/superAdminDashboardMock.ts'
import type { OperatorStatus } from '../../data/superAdmin/operatorsMock.ts'

export default function SuperAdminDashboardPage() {
  return (
    <SuperAdminPageShell title="Dashboard" subtitle="Platform overview and pending actions">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SUPER_ADMIN_STATS.map((stat) => (
          <SuperAdminStatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            tone={stat.tone}
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft">
          <h2 className="text-base font-bold text-ink">Action required</h2>
          <ul className="mt-3 space-y-2">
            {PLATFORM_ALERTS.map((alert) => (
              <li
                key={alert.id}
                className="flex flex-col gap-2 rounded-lg border border-secondary-200 bg-surface-muted/50 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm text-ink">{alert.message}</p>
                <Link
                  to={alert.to}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-secondary-900 hover:underline"
                >
                  {alert.action}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-ink">Recent operators</h2>
            <Link
              to="/super-admin/operators"
              className="text-sm font-medium text-secondary-900 hover:underline"
            >
              View all
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-secondary-100">
            {RECENT_OPERATORS.map((op) => (
              <li
                key={op.id}
                className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{op.name}</p>
                  <p className="text-xs text-ink-muted">
                    ID {op.id} · {op.state} · Joined {op.joined}
                  </p>
                </div>
                <OperatorStatusBadge status={op.status as OperatorStatus} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SuperAdminPageShell>
  )
}

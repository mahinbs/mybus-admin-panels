import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import {
  REVENUE_CHART_MONTHS,
  REVENUE_CHART_VALUES,
  TOP_OPERATORS_REVENUE,
} from '../../data/superAdmin/reportsMock.ts'

const chartData = REVENUE_CHART_MONTHS.map((name, i) => ({
  name,
  revenue: REVENUE_CHART_VALUES[i],
}))

export default function SuperAdminRevenueReportPage() {
  return (
    <SuperAdminPageShell
      title="Revenue report"
      subtitle="Platform gross revenue across all operators (₹ Cr)"
    >
      <section className="rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft">
        <h2 className="text-base font-bold text-ink">Monthly gross revenue</h2>
        <div className="mt-4 h-64 w-full min-w-0 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} unit=" Cr" />
              <Tooltip formatter={(value) => [`₹${Number(value)} Cr`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#111827" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft">
        <h2 className="text-base font-bold text-ink">Top operators by revenue</h2>
        <ul className="mt-3 divide-y divide-secondary-100">
          {TOP_OPERATORS_REVENUE.map((row) => (
            <li
              key={row.name}
              className="flex flex-col gap-1 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="font-medium text-ink">{row.name}</span>
              <span className="text-sm text-ink-muted">
                {row.revenue} · {row.share} share
              </span>
            </li>
          ))}
        </ul>
      </section>
    </SuperAdminPageShell>
  )
}

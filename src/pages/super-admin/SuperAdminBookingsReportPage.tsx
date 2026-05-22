import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import { BOOKINGS_CHART_MONTHS, BOOKINGS_CHART_VALUES } from '../../data/superAdmin/reportsMock.ts'

const chartData = BOOKINGS_CHART_MONTHS.map((name, i) => ({
  name,
  bookings: BOOKINGS_CHART_VALUES[i],
}))

export default function SuperAdminBookingsReportPage() {
  return (
    <SuperAdminPageShell
      title="Bookings report"
      subtitle="Total platform bookings by month"
    >
      <section className="rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-bold text-ink">Booking volume trend</h2>
          <p className="text-sm text-ink-muted">May 2026: 53,800 bookings (+5.5%)</p>
        </div>
        <div className="mt-4 h-64 w-full min-w-0 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => [Number(value).toLocaleString('en-IN'), 'Bookings']}
              />
              <Line
                type="monotone"
                dataKey="bookings"
                stroke="#111827"
                strokeWidth={2}
                dot={{ r: 4, fill: '#111827' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Today', value: '1,284' },
          { label: 'This week', value: '8,420' },
          { label: 'This month', value: '53,800' },
        ].map((card) => (
          <article
            key={card.label}
            className="rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft"
          >
            <p className="text-sm text-ink-muted">{card.label}</p>
            <p className="mt-1 text-2xl font-bold text-ink">{card.value}</p>
          </article>
        ))}
      </div>
    </SuperAdminPageShell>
  )
}

import { IndianRupee, Ticket, Armchair, XCircle } from 'lucide-react'

const STATS = [
  {
    label: 'Revenue',
    value: '₹29,491',
    icon: IndianRupee,
    iconBg: 'bg-primary-100 text-primary',
  },
  {
    label: 'Seats booked',
    value: '34',
    icon: Armchair,
    iconBg: 'bg-warning-light text-warning',
  },
  {
    label: 'Tickets booked',
    value: '26',
    icon: Ticket,
    iconBg: 'bg-success-light text-success',
  },
  {
    label: 'Cancelled tickets',
    value: '0',
    icon: XCircle,
    iconBg: 'bg-danger-light text-danger',
  },
]

export default function TodaysSales() {
  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">Today&apos;s sales</h2>
        <span className="text-sm text-ink-muted">
          Last refreshed at {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATS.map(({ label, value, icon: Icon, iconBg }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft"
          >
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconBg}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-ink-muted">{label}</p>
              <p className="text-lg font-bold text-ink">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

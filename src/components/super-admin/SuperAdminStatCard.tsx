type SuperAdminStatCardProps = {
  label: string
  value: string
  change: string
  tone?: 'primary' | 'success' | 'warning' | 'danger'
}

const toneStyles = {
  primary: 'border-t-primary',
  success: 'border-t-success',
  warning: 'border-t-warning',
  danger: 'border-t-danger',
}

export default function SuperAdminStatCard({
  label,
  value,
  change,
  tone = 'primary',
}: SuperAdminStatCardProps) {
  return (
    <article
      className={`rounded-xl border border-secondary-200 border-t-4 bg-surface p-4 shadow-soft ${toneStyles[tone]}`}
    >
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
      <p className="mt-1 text-xs font-medium text-ink-muted">{change}</p>
    </article>
  )
}

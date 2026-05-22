import { Frown, Search, Smile } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import {
  CASES_AGREED_FOOTER,
  CASES_AGREED_LEGEND,
  CASE_STATUS_FILTERS,
  FREQUENT_ISSUE_TYPES,
  OPEN_CASES_STATS,
  RESOLUTION_TIME_STATS,
  RESPONSE_STATS,
  type CaseStatusFilter,
} from '../../data/complaintsMock.ts'

function SummaryMetricCard({
  icon,
  iconTone,
  title,
  children,
  footer,
  footerTone,
}: {
  icon: ReactNode
  iconTone: 'success' | 'danger'
  title: string
  children: ReactNode
  footer: string
  footerTone: 'success' | 'danger' | 'info'
}) {
  const footerBg =
    footerTone === 'success'
      ? 'bg-success-light'
      : footerTone === 'danger'
        ? 'bg-danger-light'
        : 'bg-primary-50'

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex items-start gap-2">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              iconTone === 'success' ? 'text-success' : 'text-danger'
            }`}
          >
            {icon}
          </span>
          <h3 className="text-sm font-semibold text-ink">{title}</h3>
        </div>
        {children}
      </div>
      <p className={`border-t border-secondary-100 px-4 py-2.5 text-xs leading-snug text-ink ${footerBg}`}>
        {footer}
      </p>
    </div>
  )
}

function CasesEmptyIllustration() {
  return (
    <div className="relative mx-auto h-28 w-36">
      <div className="absolute left-1/2 top-2 h-20 w-16 -translate-x-1/2 rounded-md border-2 border-primary-200 bg-primary-50 shadow-soft" />
      <div className="absolute left-1/2 top-6 h-14 w-12 -translate-x-1/2 rounded border border-secondary-200 bg-surface" />
      <div className="absolute left-1/2 top-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-success-light">
        <span className="text-lg font-bold text-success">✓</span>
      </div>
      <div className="absolute bottom-0 left-2 h-3 w-20 rounded-full bg-secondary-100" />
      <div className="absolute bottom-4 right-0 h-2 w-10 rounded-full bg-secondary-100" />
    </div>
  )
}

export default function ComplaintsTodaySummary() {
  const [statusFilter, setStatusFilter] = useState<CaseStatusFilter>('Open')
  const [searchQuery, setSearchQuery] = useState('')

  const visibleIssues = FREQUENT_ISSUE_TYPES.slice(0, 4)
  const hiddenCount = FREQUENT_ISSUE_TYPES.length - visibleIssues.length

  return (
    <div className="mt-6 space-y-6">
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <SummaryMetricCard
          icon={<Smile className="h-7 w-7" strokeWidth={1.5} />}
          iconTone="success"
          title="Open cases"
          footer={OPEN_CASES_STATS.footer}
          footerTone="success"
        >
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl lg:text-4xl font-bold text-ink">{OPEN_CASES_STATS.total}</p>
              <p className="text-xs text-ink-muted">Total</p>
            </div>
            <div>
              <p className="text-2xl lg:text-4xl font-bold text-ink">{OPEN_CASES_STATS.over24h}</p>
              <p className="text-xs text-ink-muted">&gt; 24h</p>
            </div>
          </div>
        </SummaryMetricCard>

        <SummaryMetricCard
          icon={<Smile className="h-7 w-7" strokeWidth={1.5} />}
          iconTone="success"
          title="Avg resolution time"
          footer={RESOLUTION_TIME_STATS.footer}
          footerTone="success"
        >
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl lg:text-4xl font-bold text-ink">{RESOLUTION_TIME_STATS.yourTime}</p>
              <p className="text-xs text-ink-muted">Your time</p>
            </div>
            <div>
              <p className="text-xl lg:text-4xl font-bold text-ink">{RESOLUTION_TIME_STATS.idealTime}</p>
              <p className="text-xs text-ink-muted">Ideal time</p>
            </div>
          </div>
        </SummaryMetricCard>

        <SummaryMetricCard
          icon={<Frown className="h-7 w-7" strokeWidth={1.5} />}
          iconTone="danger"
          title="Your MY BUS response"
          footer={RESPONSE_STATS.footer}
          footerTone="danger"
        >
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl lg:text-4xl font-bold text-ink">{RESPONSE_STATS.responded}</p>
              <p className="text-xs text-ink-muted">Responded</p>
            </div>
            <div>
              <p className="text-2xl lg:text-4xl font-bold text-danger">{RESPONSE_STATS.notResponded}</p>
              <p className="text-xs text-ink-muted">Not responded</p>
            </div>
          </div>
        </SummaryMetricCard>

        <SummaryMetricCard
          icon={<span className="h-7 w-7" />}
          iconTone="success"
          title="Cases agreed"
          footer={CASES_AGREED_FOOTER}
          footerTone="info"
        >
          <ul className="mb-3 flex flex-wrap gap-3 text-xs text-ink-muted">
            {CASES_AGREED_LEGEND.map((item) => (
              <li key={item.id} className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-sm ${item.color}`} />
                {item.label}
              </li>
            ))}
          </ul>
          <p className="py-6 text-center text-sm text-ink-muted">No data available</p>
        </SummaryMetricCard>
      </div>

      <section className="rounded-lg border border-secondary-200 bg-surface px-4 py-4 shadow-soft">
        <h2 className="mb-3 text-sm font-semibold text-ink">Frequent issue types</h2>
        <div className="flex flex-wrap items-center gap-2">
          {visibleIssues.map((issue) => (
            <button
              key={issue.id}
              type="button"
              className="group relative overflow-hidden rounded-full border border-secondary-200 bg-surface px-3 py-2 text-left text-xs font-medium text-ink transition hover:border-primary-200"
            >
              <span className="relative z-10">{issue.label}</span>
              <span className="relative z-10 ml-1.5 font-bold text-danger">
                {issue.percent}%
              </span>
              <span
                className="absolute bottom-0 left-0 h-0.5 bg-danger transition-all"
                style={{ width: `${Math.min(issue.percent, 100)}%` }}
              />
            </button>
          ))}
          {hiddenCount > 0 && (
            <button
              type="button"
              className="rounded-full border border-dashed border-secondary-300 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary-50"
            >
              + {hiddenCount}
            </button>
          )}
        </div>
      </section>

      <section className="rounded-lg border border-secondary-200 bg-surface shadow-soft">
        <div className="flex flex-wrap items-center gap-2 border-b border-secondary-200 px-4 py-3">
          {CASE_STATUS_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatusFilter(filter)}
              className={`rounded px-4 py-1.5 text-sm font-medium transition ${
                statusFilter === filter
                  ? 'bg-primary text-ink-inverse'
                  : 'border border-secondary-200 bg-surface text-ink hover:border-primary-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-b border-secondary-200 px-4 py-3">
          <div className="flex min-w-[200px] flex-1 items-center gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by PNR / Case ID"
              className="h-9 flex-1 rounded border border-secondary-200 px-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
            />
            <button
              type="button"
              className="flex h-9 items-center gap-1.5 rounded border border-secondary-200 bg-secondary-50 px-4 text-sm font-medium text-ink transition hover:bg-secondary-100"
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-sm font-medium text-primary hover:underline"
          >
            Clear Search
          </button>
        </div>

        <div className="flex min-h-[280px] flex-col items-center justify-center px-6 py-16">
          <CasesEmptyIllustration />
          <p className="mt-6 text-base font-medium text-ink-muted">No Cases Available</p>
        </div>
      </section>
    </div>
  )
}

import {
  Armchair,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  IndianRupee,
} from 'lucide-react'
import { Fragment, useState } from 'react'
import {
  FULFILLED_CAMPAIGNS,
  FULFILLED_SUMMARY,
  type FulfilledCampaign,
} from '../../data/sponsoredMock.ts'
import ClicksServedChart from './ClicksServedChart.tsx'

const COL_COUNT = 9

function formatCurrency(amount: number, decimals = 0) {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`
}

function StatusBadge({ status }: { status: FulfilledCampaign['status'] }) {
  const isFull = status === 'FULFILLED'
  return (
    <span
      className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
        isFull
          ? 'bg-success-light text-success'
          : 'bg-warning-light text-warning'
      }`}
    >
      {status}
    </span>
  )
}

export default function SponsoredFulfilledTab() {
  const [page, setPage] = useState(1)
  const [expandedId, setExpandedId] = useState<string | null>(
    FULFILLED_CAMPAIGNS[0]?.id ?? null,
  )
  const totalPages = 1

  const toggleRow = (id: string) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <div className="mt-4 space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-lg border border-secondary-200 bg-surface px-5 py-4 shadow-soft">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-danger-light">
            <IndianRupee className="h-6 w-6 text-danger" strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Amount spent</p>
            <p className="text-xl font-bold text-ink">
              {formatCurrency(FULFILLED_SUMMARY.amountSpent)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-secondary-200 bg-surface px-5 py-4 shadow-soft">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warning-light">
            <Armchair className="h-6 w-6 text-warning" strokeWidth={1.75} />
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Campaign seats</p>
            <p className="text-xl font-bold text-ink">
              {FULFILLED_SUMMARY.campaignSeats.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-secondary-200 bg-surface px-5 py-4 shadow-soft">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-100">
            <IndianRupee className="h-6 w-6 text-primary" strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Campaign revenue</p>
            <p className="text-xl font-bold text-ink">
              {formatCurrency(FULFILLED_SUMMARY.campaignRevenue, 1)}
            </p>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead>
              <tr className="border-b border-secondary-200 bg-secondary-50">
                {[
                  'Campaign',
                  'Start Date',
                  'Campaign DOJs',
                  'Clicks Used',
                  'CPC',
                  'Amount Spent / Total Budget',
                  'Campaign Seats',
                  'Campaign Revenue',
                  '',
                ].map((col) => (
                  <th
                    key={col || 'action'}
                    className="px-4 py-3 text-xs font-semibold text-ink-muted"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FULFILLED_CAMPAIGNS.map((row) => {
                const isExpanded = expandedId === row.id
                return (
                  <Fragment key={row.id}>
                    <tr
                      className={`border-b border-secondary-100 ${
                        isExpanded ? 'bg-surface-muted/30' : 'hover:bg-surface-muted/40'
                      }`}
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-ink">{row.code}</p>
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-ink">{row.startDate}</p>
                        <p className="text-xs text-ink-muted">
                          Duration - {row.durationDays} days
                        </p>
                      </td>
                      <td className="px-4 py-3 text-ink">{row.dojRange}</td>
                      <td className="px-4 py-3 text-ink">
                        {row.clicksUsed}/{row.clicksTotal}
                      </td>
                      <td className="px-4 py-3 text-ink">{formatCurrency(row.cpc)}</td>
                      <td className="px-4 py-3 text-ink">
                        {formatCurrency(row.amountSpent)} /{' '}
                        {formatCurrency(row.totalBudget)}
                      </td>
                      <td className="px-4 py-3 text-ink">{row.seats}</td>
                      <td className="px-4 py-3 text-ink">
                        {formatCurrency(row.revenue, 1)}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => toggleRow(row.id)}
                          className="rounded p-1 text-primary hover:bg-primary-50"
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? 'Collapse campaign' : 'Expand campaign'}
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="border-b border-secondary-200 bg-[#f8f9fb]">
                        <td colSpan={COL_COUNT} className="px-4 py-4">
                          <ClicksServedChart data={row.clicksServed} />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-secondary-200 px-4 py-3">
          <span className="text-sm text-ink-muted">
            {page} of {totalPages} pages
          </span>
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded border border-secondary-200 p-1.5 text-ink-muted hover:bg-surface-muted disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded border border-secondary-200 p-1.5 text-ink-muted hover:bg-surface-muted disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  )
}

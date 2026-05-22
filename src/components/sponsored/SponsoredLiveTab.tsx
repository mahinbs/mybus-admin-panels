import { useState } from 'react'

const STATUS_FILTERS = ['Live', 'Paused', 'Scheduled'] as const

const TABLE_COLUMNS = [
  'Campaign',
  'Start Date',
  'Campaign DOJs',
  'Clicks Used',
  'CPC',
  'Amount Spent / Total Budget',
  'Campaign Seats',
  'Campaign Revenue',
] as const

function EmptyCampaignIllustration() {
  return (
    <div className="relative mx-auto h-36 w-56">
      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-secondary-200" />
      <div className="absolute left-6 top-10 flex h-[72px] w-[100px] overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
        <div className="w-2 shrink-0 bg-primary" />
        <div className="flex flex-1 flex-col justify-center gap-2 px-3 py-2">
          <div className="h-2 w-full max-w-[60px] rounded bg-secondary-100" />
          <div className="h-2 w-full max-w-[40px] rounded bg-secondary-100" />
        </div>
      </div>
      <div className="absolute left-16 top-4 flex h-[72px] w-[100px] overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-md rotate-3">
        <div className="w-2 shrink-0 bg-primary" />
        <div className="flex flex-1 flex-col justify-center gap-2 px-3 py-2">
          <div className="h-2 w-full max-w-[60px] rounded bg-secondary-100" />
          <div className="h-2 w-full max-w-[40px] rounded bg-secondary-100" />
        </div>
      </div>
    </div>
  )
}

export default function SponsoredLiveTab() {
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTERS)[number]>('Live')
  const campaignCount = 0

  return (
    <div className="mt-4 space-y-4">
      {/* Error bar */}
      <div className="rounded-md border border-secondary-200 bg-surface-muted px-4 py-2.5 text-center text-sm text-ink-muted">
        Error - No Campaign Found
      </div>

      {/* Campaigns section */}
      <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-200 px-4 py-3">
          <h2 className="text-sm font-bold text-ink">Campaigns ({campaignCount})</h2>
          <div className="flex rounded-md border border-secondary-200 p-0.5">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded px-4 py-1.5 text-xs font-semibold transition ${
                  statusFilter === status
                    ? 'bg-primary text-ink-inverse'
                    : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Table header */}
        <div className="overflow-x-auto border-b border-secondary-200 bg-secondary-50">
          <div className="flex min-w-[1000px]">
            {TABLE_COLUMNS.map((col) => (
              <div
                key={col}
                className="flex-1 px-3 py-2.5 text-xs font-semibold text-ink-muted first:min-w-[140px]"
              >
                {col}
              </div>
            ))}
          </div>
        </div>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center px-4 py-16">
          <EmptyCampaignIllustration />
          <p className="mt-8 text-base font-bold text-ink">No data found!</p>
          <p className="mt-1 text-sm text-ink-muted">No campaigns found</p>
        </div>
      </section>
    </div>
  )
}

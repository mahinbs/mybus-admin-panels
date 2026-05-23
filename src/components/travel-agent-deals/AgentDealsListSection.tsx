import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { AgentDeal, TaDealTabId } from '../../data/travelAgentDealsMock.ts'
import { TA_DEAL_TYPE_FILTERS } from '../../data/travelAgentDealsMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'
import AgentDealsEmptyIllustration from './AgentDealsEmptyIllustration.tsx'

type AgentDealsListSectionProps = {
  tab: TaDealTabId
  columns: readonly string[]
  showStatusToggle?: boolean
  deals?: AgentDeal[]
}

export default function AgentDealsListSection({
  tab,
  columns,
  showStatusToggle = false,
  deals: dealsProp = [],
}: AgentDealsListSectionProps) {
  const [dealType, setDealType] = useState<string>(TA_DEAL_TYPE_FILTERS[0])
  const [statusFilter, setStatusFilter] = useState<'Active' | 'Inactive'>('Active')
  const [searchQuery, setSearchQuery] = useState('')

  const deals = useMemo(() => {
    let list = dealsProp.filter((d) => d.tab === tab)

    if (dealType !== 'All') {
      list = list.filter((d) => d.dealType === dealType)
    }
    if (showStatusToggle) {
      list = list.filter((d) => d.status === statusFilter)
    }

    const q = searchQuery.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (d) =>
          d.campaignId.toLowerCase().includes(q) ||
          d.name.toLowerCase().includes(q) ||
          d.route.toLowerCase().includes(q),
      )
    }

    return list
  }, [tab, dealType, statusFilter, showStatusToggle, searchQuery, dealsProp])

  return (
    <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-200 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">
          Agent deals ({deals.length} Results)
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {showStatusToggle && (
            <div className="flex rounded-md border border-secondary-200 p-0.5">
              {(['Active', 'Inactive'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded px-3 py-1 text-xs font-medium transition ${
                    statusFilter === status
                      ? 'bg-primary text-ink-inverse'
                      : 'text-ink hover:bg-surface-muted'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
          <FilterDropdown
            prefixLabel="Deal Type"
            value={dealType}
            options={[...TA_DEAL_TYPE_FILTERS]}
            onChange={setDealType}
          />
          <div className="relative min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search campaign ID/Name/Route"
              className="h-9 w-full min-w-[220px] rounded border border-secondary-200 bg-surface py-2 pl-9 pr-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      <div className="hidden border-b border-secondary-200 bg-secondary-50 sm:grid"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
      >
        {columns.map((col) => (
          <div
            key={col}
            className="px-4 py-2.5 text-xs font-semibold text-ink-muted"
          >
            {col}
          </div>
        ))}
      </div>

      {deals.length === 0 ? (
        <div className="bg-secondary-50/50 px-6 py-14">
          <AgentDealsEmptyIllustration />
          <p className="mt-6 text-center text-sm font-medium text-ink-muted">No data found</p>
        </div>
      ) : (
        <DealsTableRows deals={deals} columns={columns} tab={tab} />
      )}
    </section>
  )
}

function DealsTableRows({
  deals,
  columns,
  tab,
}: {
  deals: AgentDeal[]
  columns: readonly string[]
  tab: TaDealTabId
}) {
  return (
    <ul className="divide-y divide-secondary-100">
      {deals.map((deal) => (
        <li
          key={deal.id}
          className="grid gap-2 p-4 text-sm sm:gap-0"
          style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
        >
          <div>
            <p className="font-semibold text-ink">{deal.offerDetail}</p>
            <p className="text-xs text-ink-muted">{deal.campaignId}</p>
          </div>
          <div>
            <p className="font-medium text-ink">{deal.duration}</p>
            <p className="text-xs text-ink-muted">{deal.dateRange}</p>
          </div>
          {tab === 'completed' ? (
            <>
              <p className="text-ink">{deal.spend ?? '—'}</p>
              <p className="text-ink">{deal.revenue ?? '—'}</p>
              <div>
                <p className="text-ink">{deal.route}</p>
                <p className="text-xs text-ink-muted">{deal.services}</p>
              </div>
            </>
          ) : (
            <>
              <p className="text-ink">{deal.route}</p>
              <p className="text-xs text-ink-muted">{deal.services}</p>
            </>
          )}
          <p className="font-medium text-ink">{deal.status}</p>
        </li>
      ))}
    </ul>
  )
}

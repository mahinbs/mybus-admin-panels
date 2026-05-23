import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import {
  TA_DEAL_TIMEFRAMES,
  TA_SUMMARY_METRICS,
} from '../../data/travelAgentDealsMock.ts'

export default function AgentDealsSummary({ dealsCreated = 0 }: { dealsCreated?: number }) {
  const [timeframe, setTimeframe] = useState<string>(TA_DEAL_TIMEFRAMES[0])
  const [open, setOpen] = useState(false)

  const metrics = TA_SUMMARY_METRICS.map((metric) =>
    metric.id === 'created' ? { ...metric, value: String(dealsCreated) } : metric,
  )

  return (
    <section className="rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">Summary</h2>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1 rounded border border-secondary-200 bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-primary-200"
          >
            {timeframe}
            <ChevronDown className="h-3.5 w-3.5 text-ink-muted" />
          </button>
          {open && (
            <>
              <button
                type="button"
                className="fixed inset-0 z-10"
                aria-label="Close"
                onClick={() => setOpen(false)}
              />
              <ul className="absolute right-0 z-20 mt-1 min-w-[130px] rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                {TA_DEAL_TIMEFRAMES.map((opt) => (
                  <li key={opt}>
                    <button
                      type="button"
                      onClick={() => {
                        setTimeframe(opt)
                        setOpen(false)
                      }}
                      className={`w-full px-3 py-2 text-left text-xs hover:bg-surface-muted ${
                        timeframe === opt ? 'font-semibold text-primary' : 'text-ink'
                      }`}
                    >
                      {opt}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="grid divide-y divide-secondary-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className="border-l-[3px] border-primary px-4 py-4 sm:border-l-[3px]"
          >
            <p className="text-2xl font-bold text-ink">{metric.value}</p>
            <p className="mt-0.5 text-xs text-ink-muted">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

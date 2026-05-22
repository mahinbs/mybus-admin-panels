import {
  AVG_TAT_CHART,
  AVG_TAT_FOOTER,
  CSAT_CHART,
  CSAT_FOOTER_NOTE,
  TXN_COMPLAINTS_CHART,
  TXN_COMPLAINTS_FOOTER,
} from '../../data/complaintsMock.ts'
import ComplaintsMetricChartCard from './ComplaintsMetricChartCard.tsx'

const pct = (v: number) => `${v}%`
const hrs = (v: number) => `${v}`

export default function ComplaintsDashboardTab() {
  return (
    <div className="mt-6 space-y-4">
      <ComplaintsMetricChartCard
        title="Total % Txn with complaints"
        data={TXN_COMPLAINTS_CHART}
        formatValue={pct}
        yDomain={[0, 1.4]}
        yTicks={[0, 0.35, 0.7, 1.05, 1.4]}
        footerGroups={TXN_COMPLAINTS_FOOTER}
        tall
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <ComplaintsMetricChartCard
          title="Average TAT (Hrs)"
          data={AVG_TAT_CHART}
          formatValue={hrs}
          yDomain={[0, 56]}
          yTicks={[0, 14, 28, 42, 56]}
          footerGroups={AVG_TAT_FOOTER}
        />

        <ComplaintsMetricChartCard
          title="CSAT %"
          data={CSAT_CHART}
          formatValue={pct}
          yDomain={[0, 110]}
          yTicks={[0, 25, 50, 75, 100]}
          footerNote={CSAT_FOOTER_NOTE}
        />
      </div>

      <p className="pb-2 text-xs text-ink-muted">
        MY BUS Admin · Complaints analytics
      </p>
    </div>
  )
}

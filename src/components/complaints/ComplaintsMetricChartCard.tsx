import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ComplaintsChartPoint, ComplaintsFooterGroup } from '../../data/complaintsMock.ts'
import { COMPLAINTS_BENCHMARK_LABEL } from '../../data/complaintsMock.ts'
import ComplaintsFooterTags from './ComplaintsFooterTags.tsx'

type ComplaintsMetricChartCardProps = {
  title: string
  vsLastMonth?: string
  data: ComplaintsChartPoint[]
  formatValue: (value: number) => string
  yDomain?: [number, number]
  yTicks?: number[]
  footerGroups?: ComplaintsFooterGroup[]
  footerNote?: string
  tall?: boolean
}

export default function ComplaintsMetricChartCard({
  title,
  vsLastMonth = '0% vs last Month',
  data,
  formatValue,
  yDomain,
  yTicks,
  footerGroups,
  footerNote,
  tall = false,
}: ComplaintsMetricChartCardProps) {
  return (
    <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">{title}</h2>
        <span className="text-xs text-ink-muted">{vsLastMonth}</span>
      </div>

      <div className="px-2 pt-2 pb-1">
        <div className={`w-full ${tall ? 'h-56 sm:h-64' : 'h-48 sm:h-52'}`}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 28, right: 12, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8EC" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={yDomain}
                ticks={yTicks}
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
                width={36}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: '1px solid #E8E8EC',
                  fontSize: 12,
                }}
                formatter={(value, name) => [
                  formatValue(Number(value ?? 0)),
                  name === 'yours' ? 'Your' : COMPLAINTS_BENCHMARK_LABEL,
                ]}
              />
              <Line
                type="monotone"
                dataKey="yours"
                name="yours"
                stroke="#5C5C6F"
                strokeWidth={2}
                dot={{ r: 4, fill: '#5C5C6F', stroke: '#fff', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              >
                <LabelList
                  dataKey="yours"
                  position="top"
                  offset={10}
                  formatter={(v) => formatValue(Number(v ?? 0))}
                  className="fill-ink text-[10px] font-semibold"
                />
              </Line>
              <Line
                type="monotone"
                dataKey="benchmark"
                name="benchmark"
                stroke="#9333EA"
                strokeWidth={2}
                strokeDasharray="6 4"
                dot={false}
                activeDot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap justify-center gap-5 pb-2 text-xs font-medium text-ink-muted">
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-6 bg-secondary-500" />
            Your
          </span>
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-6 border-t-2 border-dashed border-primary" />
            {COMPLAINTS_BENCHMARK_LABEL}
          </span>
        </div>
      </div>

      {footerGroups && footerGroups.length > 0 && (
        <ComplaintsFooterTags groups={footerGroups} />
      )}

      {footerNote && (
        <p className="border-t border-secondary-100 px-4 py-3 text-xs leading-relaxed text-ink-muted">
          {footerNote}
        </p>
      )}
    </section>
  )
}

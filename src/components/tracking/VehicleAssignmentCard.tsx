import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ASSIGNMENT_DAY_RANGES,
  ASSIGNMENT_LEGEND,
  VEHICLE_ASSIGNMENT_DATA,
} from '../../data/trackingMock.ts'
import TrackingCardFooter from './TrackingCardFooter.tsx'

export default function VehicleAssignmentCard() {
  const [range, setRange] = useState<string>(ASSIGNMENT_DAY_RANGES[0])
  const [open, setOpen] = useState(false)

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-secondary-100 px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-ink">Vehicle assignment</h2>
          <p className="text-xs text-ink-muted">Day wise assignment trends</p>
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1 rounded border border-secondary-200 bg-surface px-2.5 py-1 text-xs font-medium text-ink"
          >
            {range}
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
              <ul className="absolute right-0 z-20 mt-1 rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                {ASSIGNMENT_DAY_RANGES.map((opt) => (
                  <li key={opt}>
                    <button
                      type="button"
                      onClick={() => {
                        setRange(opt)
                        setOpen(false)
                      }}
                      className={`w-full px-3 py-2 text-left text-xs hover:bg-surface-muted ${
                        range === opt ? 'font-semibold text-primary' : 'text-ink'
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

      <div className="px-2 pt-2 pb-1">
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={VEHICLE_ASSIGNMENT_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8EC" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: '1px solid #E8E8EC',
                  fontSize: 11,
                }}
              />
              <Legend wrapperStyle={{ display: 'none' }} />
              {ASSIGNMENT_LEGEND.map((item) => (
                <Bar
                  key={item.key}
                  dataKey={item.key}
                  name={item.label}
                  stackId="assign"
                  fill={item.color}
                  maxBarSize={36}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 px-2 pb-2">
          {ASSIGNMENT_LEGEND.map((item) => (
            <span key={item.key} className="flex items-center gap-1 text-[10px] text-ink-muted">
              <span
                className="h-2 w-2 rounded-sm"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <TrackingCardFooter
        message="0 pax affected in last 7 days"
        actionLabel="View today's assignment"
        showAssignmentModal
      />
    </article>
  )
}

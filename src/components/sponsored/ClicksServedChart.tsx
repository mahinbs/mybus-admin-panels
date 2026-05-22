import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ClicksServedDay } from '../../data/sponsoredMock.ts'

type ClicksServedChartProps = {
  data: ClicksServedDay[]
}

export default function ClicksServedChart({ data }: ClicksServedChartProps) {
  return (
    <div className="rounded-lg border border-secondary-200 bg-surface p-4">
      <h3 className="mb-4 text-sm font-bold text-ink">Clicks served</h3>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8E8EC" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              domain={[0, 70]}
              ticks={[0, 10, 20, 30, 40, 50, 60, 70]}
            />
            <Tooltip
              cursor={{ fill: 'rgba(147, 51, 234, 0.08)' }}
              contentStyle={{
                borderRadius: 8,
                border: '1px solid #E8E8EC',
                fontSize: 12,
              }}
              formatter={(value) => [value ?? 0, 'Clicks']}
            />
            <Bar dataKey="clicks" fill="#9333EA" radius={[2, 2, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

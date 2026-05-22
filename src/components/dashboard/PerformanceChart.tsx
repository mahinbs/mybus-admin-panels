import { useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  BUS_TYPES,
  GMV_DATA,
  LOCATIONS,
  SERVICE_FILTERS,
} from '../../data/dashboardMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'

export default function PerformanceChart() {
  const [range, setRange] = useState<'weeks' | 'months'>('weeks')
  const [source, setSource] = useState<string>(LOCATIONS[0])
  const [destination, setDestination] = useState<string>(LOCATIONS[0])
  const [busType, setBusType] = useState<string>(BUS_TYPES[0])
  const [services, setServices] = useState<string>(SERVICE_FILTERS[0])

  const chartData = GMV_DATA.map((d) => ({
    name: d.period,
    gmv: d.gmv / 1000,
    label: d.label,
  }))

  return (
    <section className="rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft lg:p-5">
      <h2 className="text-base font-bold text-ink">Overall service performance</h2>
      <p className="mt-1 text-sm text-ink-muted">
        Track GMV trends across your active routes and bus types.
      </p>

      <div className="mt-4 flex flex-wrap items-end gap-2">
        <FilterDropdown
          prefixLabel="Source"
          value={source}
          options={[...LOCATIONS]}
          onChange={setSource}
          searchable
        />
        <FilterDropdown
          prefixLabel="Destination"
          value={destination}
          options={[...LOCATIONS]}
          onChange={setDestination}
          searchable
        />
        <FilterDropdown
          prefixLabel="Bus Type"
          value={busType}
          options={[...BUS_TYPES]}
          onChange={setBusType}
          searchable
        />
        <FilterDropdown
          prefixLabel="Services"
          value={services}
          options={[...SERVICE_FILTERS]}
          onChange={setServices}
          searchable
        />
        <button
          type="button"
          className="rounded-md bg-primary px-4 py-1.5 text-sm font-bold text-ink-inverse hover:bg-primary-dark"
        >
          Apply
        </button>
        <button type="button" className="text-sm font-medium text-primary hover:underline">
          Clear All
        </button>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => setRange('weeks')}
          className={`rounded px-3 py-1 text-sm font-medium ${
            range === 'weeks' ? 'bg-primary text-ink-inverse' : 'text-ink-muted hover:bg-surface-muted'
          }`}
        >
          Last 4 weeks
        </button>
        <button
          type="button"
          onClick={() => setRange('months')}
          className={`rounded px-3 py-1 text-sm font-medium ${
            range === 'months' ? 'bg-primary text-ink-inverse' : 'text-ink-muted hover:bg-surface-muted'
          }`}
        >
          Last 4 Months
        </button>
      </div>

      <div className="mt-2 h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8E8EC" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}K`}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: '1px solid #E8E8EC',
                fontSize: 12,
              }}
              formatter={(_, __, props) => {
                const payload = props.payload as { label?: string }
                return [payload?.label ?? '', 'GMV']
              }}
            />
            <Line
              type="monotone"
              dataKey="gmv"
              stroke="#16A34A"
              strokeWidth={2}
              dot={{ r: 5, fill: '#16A34A', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex flex-wrap justify-center gap-4 text-sm font-semibold text-success">
        {GMV_DATA.map((d) => (
          <span key={d.period}>{d.label}</span>
        ))}
      </div>
    </section>
  )
}

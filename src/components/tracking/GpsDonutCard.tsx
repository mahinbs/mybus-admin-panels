import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'

type DonutSegment = {
  name: string
  value: number
  color: string
}

type GpsDonutCardProps = {
  title: string
  data: readonly DonutSegment[]
  muted?: boolean
  /** How values appear in the legend */
  legendFormat?: 'percent' | 'count' | 'label'
}

export default function GpsDonutCard({
  title,
  data,
  muted = false,
  legendFormat,
}: GpsDonutCardProps) {
  const format = legendFormat ?? (muted ? 'count' : 'percent')
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const displayData = total > 0 ? data : [{ name: 'Empty', value: 1, color: '#E8E8EC' }]

  return (
    <article
      className={`rounded-lg border border-secondary-200 bg-surface shadow-soft ${
        muted ? 'opacity-90' : ''
      }`}
    >
      <div className="border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">{title}</h2>
      </div>
      <div className="flex flex-col items-center gap-4 px-4 py-5 sm:flex-row sm:justify-center sm:gap-8">
        <div className="h-40 w-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[...displayData]}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={68}
                paddingAngle={total > 0 ? 1 : 0}
                stroke="none"
              >
                {displayData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="space-y-2 text-sm">
          {data.map((item) => (
            <li key={item.name} className="flex items-center gap-2 text-ink">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className={muted ? 'text-ink-muted' : ''}>
                {item.name}
                {format === 'label'
                  ? ''
                  : format === 'count'
                    ? `: ${item.value}`
                    : `: ${item.value}%`}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

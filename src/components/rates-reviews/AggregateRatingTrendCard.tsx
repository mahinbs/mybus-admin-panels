import { Star } from 'lucide-react'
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
  OVERALL_AGGREGATE_RATING,
  RATING_TREND,
  ratingTone,
} from '../../data/ratesReviewsMock.ts'
import { RatingBadge } from './StarRating.tsx'

export default function AggregateRatingTrendCard() {
  const chartData = RATING_TREND.map((d) => ({
    ...d,
    label: d.date,
  }))

  return (
    <section className="rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">Aggregate rating trend</h2>
        <span className="inline-flex items-center gap-1 rounded-md bg-success-light px-2 py-1 text-sm font-bold text-success">
          <Star className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
          {OVERALL_AGGREGATE_RATING.toFixed(2)}
        </span>
      </div>

      <div className="px-2 pt-2">
        <div className="h-44 w-full sm:h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 36, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8EC" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[3.4, 4.4]}
                ticks={[3.4, 3.7, 4.0, 4.3]}
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
                width={28}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: '1px solid #E8E8EC',
                  fontSize: 12,
                }}
                formatter={(value) => [`${Number(value).toFixed(2)}`, 'Rating']}
              />
              <Line
                type="monotone"
                dataKey="rating"
                stroke="#5C5C6F"
                strokeWidth={2}
                dot={({ cx, cy, payload }) => {
                  if (cx == null || cy == null || !payload) return null
                  const tone = ratingTone(payload.rating)
                  return (
                    <g key={payload.date}>
                      <circle cx={cx} cy={cy} r={4} fill="#5C5C6F" stroke="#fff" strokeWidth={2} />
                      <foreignObject
                        x={cx - 24}
                        y={cy - 32}
                        width={48}
                        height={22}
                        className="overflow-visible"
                      >
                        <div className="flex justify-center">
                          <RatingBadge rating={payload.rating} tone={tone} />
                        </div>
                      </foreignObject>
                    </g>
                  )
                }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-4 gap-1 border-t border-secondary-100 px-2 py-3 text-center">
          {RATING_TREND.map((point) => (
            <div key={point.date}>
              <p className="text-[10px] text-ink-muted">5★ ratings</p>
              <p className="text-xs font-semibold text-ink">{point.fiveStarPct}%</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Star } from 'lucide-react'

export function StarRow({
  value,
  max = 5,
  size = 'sm',
}: {
  value: number
  max?: number
  size?: 'sm' | 'md'
}) {
  const iconClass = size === 'md' ? 'h-5 w-5' : 'h-3.5 w-3.5'
  const filled = Math.round(value)

  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          className={`${iconClass} ${
            i < filled ? 'fill-warning text-warning' : 'fill-secondary-100 text-secondary-200'
          }`}
          strokeWidth={1.5}
        />
      ))}
    </span>
  )
}

export function RatingBadge({
  rating,
  tone,
}: {
  rating: number
  tone: 'good' | 'average'
}) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-xs font-bold ${
        tone === 'good'
          ? 'bg-success-light text-success'
          : 'bg-warning-light text-warning'
      }`}
    >
      <Star className="h-3 w-3 fill-current" strokeWidth={0} />
      {rating.toFixed(1)}
    </span>
  )
}

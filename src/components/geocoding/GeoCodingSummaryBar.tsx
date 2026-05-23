import { GEOCODING_LEGEND } from '../../data/geocodingMock.ts'

type Segment = {
  notGeocodedPercent: number
  notGeocodedCount?: number
  geocodedPercent: number
  geocodedCount: number
  lowDetectionPercent: number
  lowDetectionCount: number
}

function SegmentedBar({ data }: { data: Segment }) {
  const segments = [
    { pct: data.notGeocodedPercent, color: '#DC2626', label: 'Not Geocoded' },
    { pct: data.geocodedPercent, color: '#16A34A', label: 'Geocoded' },
    { pct: data.lowDetectionPercent, color: '#D97706', label: 'Low detection' },
  ].filter((s) => s.pct > 0)

  return (
    <div className="space-y-2">
      <div className="flex h-3 overflow-hidden rounded-full bg-secondary-100">
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="h-full transition-all"
            style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
            title={`${seg.label}: ${seg.pct}%`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink">
        <span>
          {data.notGeocodedCount ?? 0} ({data.notGeocodedPercent}%) Not Geocoded
        </span>
        <span className="font-semibold text-success">
          {data.geocodedCount} ({data.geocodedPercent}%) Geocoded
        </span>
        <span className="font-semibold text-warning">
          {data.lowDetectionCount} ({data.lowDetectionPercent}%) Low detection
        </span>
      </div>
    </div>
  )
}

export default function GeoCodingSummaryBar({
  boarding,
  dropping,
}: {
  boarding: Segment
  dropping: Segment
}) {
  return (
    <section className="rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="grid gap-6 p-4 lg:grid-cols-2 lg:p-5">
        <div>
          <h3 className="mb-3 text-sm font-bold text-ink">Boarding Points Geocoding Status</h3>
          <SegmentedBar data={boarding} />
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold text-ink">Dropping Points Geocoding Status</h3>
          <SegmentedBar data={dropping} />
        </div>
      </div>
      <div className="flex flex-wrap gap-4 border-t border-secondary-100 px-4 py-2.5">
        {GEOCODING_LEGEND.map((item) => (
          <span key={item.id} className="flex items-center gap-1.5 text-xs text-ink-muted">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
      </div>
    </section>
  )
}

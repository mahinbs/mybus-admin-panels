import { ArrowLeft, Check, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import GeoCodingBpDpMap from '../components/geocoding/GeoCodingBpDpMap.tsx'
import { getGeoServiceDetail } from '../data/geocodingMock.ts'

function StatusTag({
  label,
  tone,
}: {
  label: string
  tone: 'warning' | 'success' | 'danger'
}) {
  const classes = {
    warning: 'border-warning/30 bg-warning-light text-warning',
    success: 'border-success/30 bg-success-light text-success',
    danger: 'border-danger/30 bg-danger-light text-danger',
  } as const

  return (
    <span className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${classes[tone]}`}>
      {label}
    </span>
  )
}

export default function GeoCodingServiceLocationPage() {
  const { serviceId } = useParams<{ serviceId: string }>()
  const detail = serviceId ? getGeoServiceDetail(serviceId) : null

  const [searchQuery, setSearchQuery] = useState('')
  const [noLatLongOnly, setNoLatLongOnly] = useState(false)
  const [lowDetectionOnly, setLowDetectionOnly] = useState(false)
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null)
  const [mapStyle, setMapStyle] = useState<'map' | 'satellite'>('map')
  const [dateFilter, setDateFilter] = useState('May, 21')

  const filteredPoints = useMemo(() => {
    if (!detail) return []
    let list = [...detail.points]
    const query = searchQuery.trim().toLowerCase()

    if (noLatLongOnly) {
      list = list.filter((point) => !point.latLongAvailable)
    }
    if (lowDetectionOnly) {
      list = list.filter((point) => point.lowDetection)
    }
    if (query) {
      list = list.filter(
        (point) =>
          point.name.toLowerCase().includes(query) ||
          point.pointId.includes(query) ||
          point.address.toLowerCase().includes(query),
      )
    }

    return list
  }, [detail, searchQuery, noLatLongOnly, lowDetectionOnly])

  if (!detail) {
    return <Navigate to="/tracking/geo-coding" replace />
  }

  const { service } = detail

  return (
    <div className="-m-4 flex min-h-[calc(100dvh-4rem)] flex-col bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <div className="flex shrink-0 items-center gap-3 bg-secondary-800 px-4 py-3 text-ink-inverse">
        <Link
          to="/tracking/geo-coding"
          className="rounded-full border border-white/20 p-1 transition hover:bg-white/10"
          aria-label="Back to geo coding"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={2} />
        </Link>
        <h1 className="min-w-0 flex-1 text-sm font-bold sm:text-base">
          {service.time}, {service.route}
        </h1>
        <Link
          to="/tracking/geo-coding"
          className="rounded p-1 transition hover:bg-white/10 lg:hidden"
          aria-label="Close"
        >
          <X className="h-5 w-5" strokeWidth={2} />
        </Link>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <aside className="flex w-full shrink-0 flex-col border-b border-secondary-200 bg-surface lg:w-[380px] lg:border-b-0 lg:border-r">
          <div className="border-b border-secondary-100 px-4 py-3">
            <h2 className="text-sm font-bold text-ink">
              View/Edit BPs &amp; DPs ({filteredPoints.length} Results)
            </h2>
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search BP & DP"
                className="w-full rounded-md border border-secondary-200 bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setNoLatLongOnly((value) => !value)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${
                  noLatLongOnly
                    ? 'border-primary bg-primary-50 text-primary'
                    : 'border-secondary-200 text-ink-muted'
                }`}
              >
                {noLatLongOnly && <Check className="h-3 w-3" strokeWidth={3} />}
                No lat/long available
              </button>
              <button
                type="button"
                onClick={() => setLowDetectionOnly((value) => !value)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${
                  lowDetectionOnly
                    ? 'border-primary bg-primary-50 text-primary'
                    : 'border-secondary-200 text-ink-muted'
                }`}
              >
                {lowDetectionOnly && <Check className="h-3 w-3" strokeWidth={3} />}
                Low detection
              </button>
            </div>
          </div>

          <ul className="min-h-0 flex-1 divide-y divide-secondary-100 overflow-y-auto">
            {filteredPoints.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-ink-muted">
                No boarding or dropping points match your filters.
              </li>
            ) : (
              filteredPoints.map((point) => (
                <li key={point.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedPointId(point.id)}
                    className={`w-full px-4 py-4 text-left transition ${
                      selectedPointId === point.id ? 'bg-primary-50' : 'hover:bg-surface-muted/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-ink-muted">
                          {point.pointId} · {point.time}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ink">{point.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{point.address}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold text-ink-inverse ${
                          point.type === 'BP' ? 'bg-primary' : 'bg-[#9333EA]'
                        }`}
                      >
                        {point.type}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <StatusTag
                        label="Lat/Long available"
                        tone={point.latLongAvailable ? 'warning' : 'danger'}
                      />
                      <StatusTag
                        label="Correct sequence"
                        tone={point.correctSequence ? 'success' : 'danger'}
                      />
                      <StatusTag
                        label="Low detection"
                        tone={point.lowDetection ? 'danger' : 'success'}
                      />
                    </div>
                  </button>
                </li>
              ))
            )}
          </ul>
        </aside>

        <div className="relative flex min-h-[360px] min-w-0 flex-1 flex-col bg-surface">
          <div className="absolute left-3 top-3 z-20 flex flex-wrap gap-2">
            <div className="overflow-hidden rounded-md border border-secondary-200 bg-surface shadow-soft">
              <button
                type="button"
                onClick={() => setMapStyle('map')}
                className={`px-3 py-1.5 text-xs font-semibold ${
                  mapStyle === 'map' ? 'bg-primary text-ink-inverse' : 'text-ink'
                }`}
              >
                Map
              </button>
              <button
                type="button"
                onClick={() => setMapStyle('satellite')}
                className={`px-3 py-1.5 text-xs font-semibold ${
                  mapStyle === 'satellite' ? 'bg-primary text-ink-inverse' : 'text-ink'
                }`}
              >
                Satellite
              </button>
            </div>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="rounded-md border border-secondary-200 bg-surface px-3 py-1.5 text-xs font-medium text-ink shadow-soft"
            >
              <option>May, 21</option>
              <option>May, 22</option>
              <option>May, 23</option>
            </select>
          </div>

          <div className="absolute right-3 top-3 z-20 max-w-[220px] rounded-md border border-secondary-200 bg-surface/95 px-3 py-2 text-[11px] shadow-soft backdrop-blur-sm">
            <p className="flex items-center gap-2 text-ink">
              <span className="inline-block h-0.5 w-8 bg-primary" />
              Bus route on selected DOJ
            </p>
            <p className="mt-1 flex items-center gap-2 text-ink-muted">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" />
              Bus halt points
            </p>
          </div>

          <GeoCodingBpDpMap
            points={detail.points}
            halts={detail.halts}
            selectedPointId={selectedPointId}
            mapStyle={mapStyle}
            onSelectPoint={setSelectedPointId}
          />
        </div>
      </div>

      <div className="flex shrink-0 justify-end border-t border-secondary-200 bg-surface px-4 py-3">
        <Link
          to="/tracking/geo-coding"
          className="w-full rounded-md bg-primary px-6 py-2.5 text-center text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto"
        >
          Okay
        </Link>
      </div>
    </div>
  )
}

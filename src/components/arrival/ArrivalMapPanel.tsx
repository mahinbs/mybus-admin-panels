import { MapPin } from 'lucide-react'
import { getStopsForService } from '../../data/arrivalReportsMock.ts'
import type { ArrivalTabId } from '../../data/arrivalReportsMock.ts'
import ArrivalRouteMap from './ArrivalRouteMap.tsx'

type ArrivalMapPanelProps = {
  serviceId: string
  serviceRoute: string
  activeTab: ArrivalTabId
  onHide: () => void
}

export default function ArrivalMapPanel({
  serviceId,
  serviceRoute,
  activeTab,
  onHide,
}: ArrivalMapPanelProps) {
  const mapTab = activeTab === 'passengers' ? 'dropping' : activeTab
  const stops = getStopsForService(serviceId, mapTab)

  return (
    <div className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-md border border-secondary-200 bg-surface">
      <button
        type="button"
        onClick={onHide}
        className="absolute right-3 top-3 z-[1000] inline-flex items-center gap-1.5 rounded border border-secondary-200 bg-surface px-3 py-1.5 text-xs font-semibold text-primary shadow-soft"
      >
        <MapPin className="h-3.5 w-3.5" />
        Hide Map
      </button>

      <div className="absolute left-3 top-3 z-[1000] max-w-[220px] rounded border border-secondary-200 bg-surface/95 px-2.5 py-1.5 text-xs shadow-soft backdrop-blur-sm">
        <p className="font-bold text-ink">{serviceRoute}</p>
        <p className="text-ink-muted capitalize">
          {mapTab} points · {stops.length} stops
        </p>
      </div>

      <ArrivalRouteMap stops={stops} routeLabel={serviceRoute} />
    </div>
  )
}

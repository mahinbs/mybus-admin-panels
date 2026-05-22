import { MapPin } from 'lucide-react'
import { useCallback } from 'react'
import type { RestStopMapPoint } from '../../data/restStopsMock.ts'
import { REST_STOP_MAP_POINTS } from '../../data/restStopsMock.ts'
import RestStopsRouteMap from './RestStopsRouteMap.tsx'
import RestStopsWizardActions from './RestStopsWizardActions.tsx'

type RestStopsStep3MapProps = {
  source: string
  destination: string
  assignedIds: Set<string>
  onAssignedChange: (ids: Set<string>) => void
  onBack: () => void
  onNext: () => void
}

export default function RestStopsStep3Map({
  source,
  destination,
  assignedIds,
  onAssignedChange,
  onBack,
  onNext,
}: RestStopsStep3MapProps) {
  const toggleRestStop = useCallback(
    (id: string) => {
      onAssignedChange(
        (() => {
          const next = new Set(assignedIds)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          return next
        })(),
      )
    },
    [assignedIds, onAssignedChange],
  )

  const assignedPoints = REST_STOP_MAP_POINTS.filter((p) => assignedIds.has(p.id))

  return (
    <div className="px-3 py-5 sm:px-4 sm:py-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[1fr_280px]">
        <div className="order-1 min-h-[260px] overflow-hidden rounded-lg border border-secondary-200 sm:min-h-[320px] lg:order-none lg:min-h-[400px]">
          <RestStopsRouteMap
            source={source}
            destination={destination}
            points={REST_STOP_MAP_POINTS}
            assignedIds={assignedIds}
            onToggleRestStop={toggleRestStop}
          />
        </div>

        <aside className="flex flex-col rounded-lg border border-secondary-200 bg-surface-muted/50">
          <div className="border-b border-secondary-200 px-4 py-3">
            <h3 className="text-sm font-bold text-ink">Rest stops on route</h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Click a marker on the map or select below
            </p>
          </div>
          <ul className="max-h-[360px] flex-1 overflow-y-auto p-2">
            {REST_STOP_MAP_POINTS.map((point: RestStopMapPoint) => {
              const assigned = assignedIds.has(point.id)
              return (
                <li key={point.id}>
                  <button
                    type="button"
                    onClick={() => toggleRestStop(point.id)}
                    className={`mb-1 flex w-full items-start gap-2 rounded-md px-3 py-2.5 text-left text-sm transition ${
                      assigned ? 'bg-success-light text-success' : 'hover:bg-surface'
                    }`}
                  >
                    <MapPin
                      className={`mt-0.5 h-4 w-4 shrink-0 ${assigned ? 'text-success' : 'text-warning'}`}
                      strokeWidth={2}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block break-words font-medium text-ink">{point.name}</span>
                      <span className="block break-words text-xs text-ink-muted">
                        {point.subtitle}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="border-t border-secondary-200 px-4 py-2 text-xs text-ink-muted">
            {assignedPoints.length} rest stop{assignedPoints.length === 1 ? '' : 's'} assigned
          </div>
        </aside>
      </div>

      <RestStopsWizardActions
        onBack={onBack}
        primaryLabel="Next"
        onPrimary={onNext}
        primaryDisabled={assignedIds.size === 0}
      />
    </div>
  )
}

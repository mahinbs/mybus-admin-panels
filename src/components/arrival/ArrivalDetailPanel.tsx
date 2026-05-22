import { Download, MapPin, MessageSquare } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  ARRIVAL_TABS,
  getPassengersForService,
  getStopsForService,
  type ArrivalService,
  type ArrivalTabId,
} from '../../data/arrivalReportsMock.ts'
import ArrivalMapPanel from './ArrivalMapPanel.tsx'
import ArrivalPassengersTable from './ArrivalPassengersTable.tsx'
import ArrivalStopTimeline from './ArrivalStopTimeline.tsx'

export default function ArrivalDetailPanel({ service }: { service: ArrivalService }) {
  const [activeTab, setActiveTab] = useState<ArrivalTabId>('boarding')
  const [showMap, setShowMap] = useState(false)
  const [selectedPassengerIds, setSelectedPassengerIds] = useState<Set<string>>(
    () => new Set(),
  )
  const [smsSentMessage, setSmsSentMessage] = useState<string | null>(null)

  const passengers = useMemo(
    () => getPassengersForService(service.id),
    [service.id],
  )

  useEffect(() => {
    setSelectedPassengerIds(new Set())
    setSmsSentMessage(null)
  }, [service.id])

  const displayDate =
    activeTab === 'dropping' ? service.droppingDate : service.boardingDate

  const togglePassenger = (id: string) => {
    setSmsSentMessage(null)
    setSelectedPassengerIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleAllPassengers = () => {
    setSmsSentMessage(null)
    setSelectedPassengerIds((prev) => {
      const allSelected = passengers.every((p) => prev.has(p.id))
      if (allSelected) return new Set()
      return new Set(passengers.map((p) => p.id))
    })
  }

  const handleSendSms = () => {
    const count = selectedPassengerIds.size
    if (count === 0) return
    setSmsSentMessage(`SMS queued for ${count} passenger${count === 1 ? '' : 's'}.`)
    setSelectedPassengerIds(new Set())
  }

  if (showMap) {
    return (
      <div className="flex h-full min-h-[480px] flex-col bg-surface">
        <ArrivalMapPanel
          serviceId={service.id}
          serviceRoute={service.route}
          activeTab={activeTab}
          onHide={() => setShowMap(false)}
        />
      </div>
    )
  }

  return (
    <div className="flex h-full min-h-[480px] flex-col bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-secondary-200 px-3 py-2">
        <div className="flex rounded-md border border-secondary-200 p-0.5">
          {ARRIVAL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-primary text-ink-inverse'
                  : 'bg-transparent text-primary hover:bg-primary-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowMap(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            <MapPin className="h-3.5 w-3.5" />
            Show Map
          </button>
          <button type="button" className="text-ink-muted hover:text-ink" aria-label="Download">
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      {activeTab !== 'passengers' && (
        <p className="border-b border-secondary-100 px-4 py-2 text-sm font-bold text-ink">
          {displayDate}
        </p>
      )}

      <div className="flex-1 overflow-y-auto">
        {activeTab === 'boarding' && (
          <ArrivalStopTimeline stops={getStopsForService(service.id, 'boarding')} />
        )}
        {activeTab === 'dropping' && (
          <ArrivalStopTimeline stops={getStopsForService(service.id, 'dropping')} />
        )}
        {activeTab === 'passengers' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-secondary-100 bg-surface-muted/50 px-4 py-2.5">
              <p className="text-xs text-ink-muted">
                {selectedPassengerIds.size === 0
                  ? 'Select passengers to send SMS'
                  : `${selectedPassengerIds.size} passenger${
                      selectedPassengerIds.size === 1 ? '' : 's'
                    } selected`}
              </p>
              <div className="flex items-center gap-2">
                {selectedPassengerIds.size > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedPassengerIds(new Set())}
                    className="text-xs font-medium text-ink-muted hover:text-ink"
                  >
                    Clear selection
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSendSms}
                  disabled={selectedPassengerIds.size === 0}
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-1.5 text-xs font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Send SMS
                  {selectedPassengerIds.size > 0 && ` (${selectedPassengerIds.size})`}
                </button>
              </div>
            </div>
            {smsSentMessage && (
              <p className="border-b border-success/20 bg-success-light px-4 py-2 text-xs font-medium text-success">
                {smsSentMessage}
              </p>
            )}
            <ArrivalPassengersTable
              passengers={passengers}
              selectedIds={selectedPassengerIds}
              onToggle={togglePassenger}
              onToggleAll={toggleAllPassengers}
            />
          </>
        )}
      </div>
    </div>
  )
}

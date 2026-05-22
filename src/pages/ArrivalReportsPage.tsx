import { MapPinned } from 'lucide-react'
import { useMemo, useState } from 'react'
import ArrivalDetailPanel from '../components/arrival/ArrivalDetailPanel.tsx'
import ArrivalServiceList from '../components/arrival/ArrivalServiceList.tsx'
import GpsDonutCard from '../components/tracking/GpsDonutCard.tsx'
import {
  ARRIVAL_SERVICES,
  ASSIGNED_SERVICES_CHART,
  BOARDING_PUNCTUALITY_CHART,
  DROPPING_PUNCTUALITY_CHART,
} from '../data/arrivalReportsMock.ts'

export default function ArrivalReportsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState(ARRIVAL_SERVICES[0].id)

  const services = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return ARRIVAL_SERVICES
    return ARRIVAL_SERVICES.filter(
      (s) =>
        s.route.toLowerCase().includes(q) ||
        s.routeCode.toLowerCase().includes(q) ||
        s.vehicleId.toLowerCase().includes(q),
    )
  }, [searchQuery])

  const selectedService =
    ARRIVAL_SERVICES.find((s) => s.id === selectedId) ?? ARRIVAL_SERVICES[0]

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5 text-sm text-ink lg:px-6">
        Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
        <button
          type="button"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Click here
        </button>
      </div>

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex items-center gap-2">
          <MapPinned className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Arrival Reports</h1>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <GpsDonutCard
            title="Assigned Services"
            data={ASSIGNED_SERVICES_CHART}
            legendFormat="count"
          />
          <GpsDonutCard
            title="Boarding Point Punctuality"
            data={BOARDING_PUNCTUALITY_CHART}
          />
          <GpsDonutCard
            title="Dropping Point Punctuality"
            data={DROPPING_PUNCTUALITY_CHART}
          />
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft lg:min-h-[520px]">
          <div className="grid lg:grid-cols-[minmax(260px,300px)_1fr] lg:min-h-[520px]">
            <ArrivalServiceList
              services={services}
              selectedId={selectedId}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelect={setSelectedId}
            />
            <ArrivalDetailPanel key={selectedService.id} service={selectedService} />
          </div>
        </section>
      </div>
    </div>
  )
}

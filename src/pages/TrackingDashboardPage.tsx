import { Crosshair } from 'lucide-react'
import GeocodingCard from '../components/tracking/GeocodingCard.tsx'
import GpsDevicesCard from '../components/tracking/GpsDevicesCard.tsx'
import PunctualityCard from '../components/tracking/PunctualityCard.tsx'
import VehicleAssignmentCard from '../components/tracking/VehicleAssignmentCard.tsx'

export default function TrackingDashboardPage() {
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
          <Crosshair className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Tracking</h1>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <VehicleAssignmentCard />
          <GeocodingCard />
          <GpsDevicesCard />
          <PunctualityCard />
        </div>
      </div>
    </div>
  )
}

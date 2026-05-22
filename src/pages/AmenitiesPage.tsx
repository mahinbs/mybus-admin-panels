import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import AmenitiesTabBar from '../components/amenities/AmenitiesTabBar.tsx'
import BusTypeLevelTab from '../components/amenities/BusTypeLevelTab.tsx'
import DisabledAmenitiesTab from '../components/amenities/DisabledAmenitiesTab.tsx'
import ServiceLevelTab from '../components/amenities/ServiceLevelTab.tsx'
import type { AmenitiesTabId } from '../data/amenitiesMock.ts'

export default function AmenitiesPage() {
  const [activeTab, setActiveTab] = useState<AmenitiesTabId>('bus-type')

  return (
    <div className="-m-4 min-w-0 bg-[#eef0f3] lg:-m-6">
      <div className="border-b border-secondary-200 bg-surface-muted px-3 py-2.5 text-sm text-ink sm:px-4 lg:px-6">
        <p className="leading-relaxed">
          Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
          <button
            type="button"
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            Click here
          </button>
        </p>
      </div>

      <div className="space-y-4 px-3 py-4 sm:px-4 lg:px-6 lg:py-5">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
          <h1 className="text-lg font-bold text-ink sm:text-xl">Amenities</h1>
        </div>

        <section className="min-w-0 overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="border-b border-secondary-200 px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
            <AmenitiesTabBar activeTab={activeTab} onChange={setActiveTab} />
          </div>

          {activeTab === 'bus-type' && <BusTypeLevelTab />}
          {activeTab === 'service' && <ServiceLevelTab />}
          {activeTab === 'disabled' && <DisabledAmenitiesTab />}
        </section>
      </div>
    </div>
  )
}

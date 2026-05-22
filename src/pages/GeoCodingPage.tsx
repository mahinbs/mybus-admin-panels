import { Download, MapPin } from 'lucide-react'
import { useState } from 'react'
import GeoCodingPointLevelTab from '../components/geocoding/GeoCodingPointLevelTab.tsx'
import GeoCodingServiceLevelTab from '../components/geocoding/GeoCodingServiceLevelTab.tsx'
import GeoCodingSummaryBar from '../components/geocoding/GeoCodingSummaryBar.tsx'
import {
  BOARDING_GEO_SUMMARY,
  DROPPING_GEO_SUMMARY,
  GEOCODING_TABS,
  type GeocodingTabId,
} from '../data/geocodingMock.ts'

export default function GeoCodingPage() {
  const [activeTab, setActiveTab] = useState<GeocodingTabId>('service')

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
          <MapPin className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Geo Coding</h1>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-ink">Summary</h2>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
          >
            <Download className="h-4 w-4" />
            Download report
          </button>
        </div>

        <GeoCodingSummaryBar boarding={BOARDING_GEO_SUMMARY} dropping={DROPPING_GEO_SUMMARY} />

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="border-b border-secondary-200 px-4 py-3">
            <h2 className="text-sm font-bold text-ink">Geocoding</h2>
          </div>

          <div className="flex border-b border-secondary-200 px-4 pt-3">
            {GEOCODING_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`mr-4 border-b-2 pb-2 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'service' && <GeoCodingServiceLevelTab />}
          {activeTab === 'point' && <GeoCodingPointLevelTab />}
        </section>
      </div>
    </div>
  )
}

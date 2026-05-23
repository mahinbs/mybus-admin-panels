import { Download, MapPin } from 'lucide-react'
import { useState } from 'react'
import GeoCodingPointLevelTab from '../components/geocoding/GeoCodingPointLevelTab.tsx'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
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
      <AgreementBanner />

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Geo Coding</h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h2 className="text-sm font-bold text-ink">Summary</h2>
          <button
            type="button"
            onClick={() => {
              const lines = [
                'Category,Not Geocoded,Geocoded,Low Detection',
                `Boarding,${BOARDING_GEO_SUMMARY.notGeocodedCount},${BOARDING_GEO_SUMMARY.geocodedCount},${BOARDING_GEO_SUMMARY.lowDetectionCount}`,
                `Dropping,${DROPPING_GEO_SUMMARY.notGeocodedCount},${DROPPING_GEO_SUMMARY.geocodedCount},${DROPPING_GEO_SUMMARY.lowDetectionCount}`,
              ]
              const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
              const url = URL.createObjectURL(blob)
              const link = document.createElement('a')
              link.href = url
              link.download = 'geocoding-summary.csv'
              link.click()
              URL.revokeObjectURL(url)
            }}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto"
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

          <div className="-mx-4 flex overflow-x-auto border-b border-secondary-200 px-4 pt-3 sm:mx-0">
            {GEOCODING_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`mr-4 shrink-0 border-b-2 pb-2 text-sm font-semibold transition ${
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

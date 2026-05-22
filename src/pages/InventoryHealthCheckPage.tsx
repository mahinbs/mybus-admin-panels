import { Activity } from 'lucide-react'
import { useState } from 'react'
import IrhcSegmentedTabs from '../components/inventory-health-check/IrhcSegmentedTabs.tsx'
import SearchRouteTab from '../components/inventory-health-check/SearchRouteTab.tsx'
import StatusTab from '../components/inventory-health-check/StatusTab.tsx'
import type { IrhcTabId } from '../data/inventoryHealthCheckMock.ts'

export default function InventoryHealthCheckPage() {
  const [activeTab, setActiveTab] = useState<IrhcTabId>('search')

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
          <Activity className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Inventory Health Check</h1>
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="flex flex-col gap-3 border-b border-secondary-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-6">
            <IrhcSegmentedTabs activeTab={activeTab} onChange={setActiveTab} />
          </div>

          {activeTab === 'search' && <SearchRouteTab />}
          {activeTab === 'status' && <StatusTab />}
        </section>
      </div>
    </div>
  )
}

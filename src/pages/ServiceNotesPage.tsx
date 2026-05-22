import { FileText } from 'lucide-react'
import { useState } from 'react'
import GlobalLevelTab from '../components/service-notes/GlobalLevelTab.tsx'
import PolicySegmentedTabs from '../components/service-notes/PolicySegmentedTabs.tsx'
import ServiceLevelTab from '../components/service-notes/ServiceLevelTab.tsx'
import type { ServiceNotesTabId } from '../data/serviceNotesMock.ts'

export default function ServiceNotesPage() {
  const [activeTab, setActiveTab] = useState<ServiceNotesTabId>('global')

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
          <FileText className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Policies</h1>
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="border-b border-secondary-200 px-4 py-4 lg:px-6">
            <PolicySegmentedTabs activeTab={activeTab} onChange={setActiveTab} />
          </div>

          {activeTab === 'global' && <GlobalLevelTab />}
          {activeTab === 'service' && <ServiceLevelTab />}
        </section>
      </div>
    </div>
  )
}

import { AlertCircle } from 'lucide-react'
import { useState } from 'react'
import ComplaintsDashboardTab from '../components/complaints/ComplaintsDashboardTab.tsx'
import ComplaintsTodaySummary from '../components/complaints/ComplaintsTodaySummary.tsx'
import {
  COMPLAINTS_TABS,
  type ComplaintsTabId,
} from '../data/complaintsMock.ts'

export default function ComplaintsPage() {
  const [activeTab, setActiveTab] = useState<ComplaintsTabId>('today')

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

      <div className="space-y-0 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Today&apos;s summary</h1>
        </div>

        <nav className="mt-4 flex flex-wrap gap-6 border-b border-secondary-200">
          {COMPLAINTS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 pb-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? 'font-bold text-secondary-900'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
              {'badge' in tab && tab.badge === 'New' && (
                <span className="rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-bold leading-none text-ink-inverse">
                  New
                </span>
              )}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-primary" />
              )}
            </button>
          ))}
        </nav>

        {activeTab === 'today' && <ComplaintsTodaySummary />}
        {activeTab === 'dashboard' && <ComplaintsDashboardTab />}
      </div>
    </div>
  )
}

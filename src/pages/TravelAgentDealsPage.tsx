import { Ticket } from 'lucide-react'
import { useState } from 'react'
import TravelAgentDealsCompletedTab from '../components/travel-agent-deals/TravelAgentDealsCompletedTab.tsx'
import TravelAgentDealsOngoingTab from '../components/travel-agent-deals/TravelAgentDealsOngoingTab.tsx'
import { TA_DEAL_TABS, type TaDealTabId } from '../data/travelAgentDealsMock.ts'

export default function TravelAgentDealsPage() {
  const [activeTab, setActiveTab] = useState<TaDealTabId>('ongoing')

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
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-primary" strokeWidth={2} />
            <h1 className="text-xl font-bold text-ink">Travel Agent Deals</h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="text-sm font-medium text-primary hover:underline"
            >
              Why deals?
            </button>
            <button
              type="button"
              className="rounded-md bg-primary px-5 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
            >
              Create agent deals
            </button>
          </div>
        </div>

        <nav className="mt-4 flex flex-wrap gap-6 border-b border-secondary-200">
          {TA_DEAL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? 'font-bold text-secondary-900'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-primary" />
              )}
            </button>
          ))}
        </nav>

        {activeTab === 'ongoing' && <TravelAgentDealsOngoingTab />}
        {activeTab === 'completed' && <TravelAgentDealsCompletedTab />}
      </div>
    </div>
  )
}

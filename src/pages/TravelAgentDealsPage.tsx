import { Ticket } from 'lucide-react'
import { useState } from 'react'
import CreateAgentDealsModal from '../components/travel-agent-deals/CreateAgentDealsModal.tsx'
import TravelAgentDealsCompletedTab from '../components/travel-agent-deals/TravelAgentDealsCompletedTab.tsx'
import WhyTravelAgentDealsModal from '../components/travel-agent-deals/WhyTravelAgentDealsModal.tsx'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import TravelAgentDealsOngoingTab from '../components/travel-agent-deals/TravelAgentDealsOngoingTab.tsx'
import { TA_DEAL_TABS, type AgentDeal, type TaDealTabId } from '../data/travelAgentDealsMock.ts'

export default function TravelAgentDealsPage() {
  const [activeTab, setActiveTab] = useState<TaDealTabId>('ongoing')
  const [whyDealsOpen, setWhyDealsOpen] = useState(false)
  const [createDealsOpen, setCreateDealsOpen] = useState(false)
  const [deals, setDeals] = useState<AgentDeal[]>([])
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleDealCreated = (deal: AgentDeal) => {
    setDeals((current) => [...current, deal])
    setSuccessMessage(`Campaign "${deal.name}" created successfully.`)
    setActiveTab('ongoing')
  }

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <WhyTravelAgentDealsModal
        open={whyDealsOpen}
        onClose={() => setWhyDealsOpen(false)}
        onCreateDeals={() => setCreateDealsOpen(true)}
      />

      <CreateAgentDealsModal
        open={createDealsOpen}
        onClose={() => setCreateDealsOpen(false)}
        onCreate={handleDealCreated}
      />

      <div className="space-y-0 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-primary" strokeWidth={2} />
            <h1 className="text-xl font-bold text-ink">Travel Agent Deals</h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setWhyDealsOpen(true)}
              className="text-sm font-medium text-primary hover:underline"
            >
              Why deals?
            </button>
            <button
              type="button"
              onClick={() => setCreateDealsOpen(true)}
              className="rounded-md bg-primary px-5 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
            >
              Create agent deals
            </button>
          </div>
        </div>

        {successMessage && (
          <div className="mt-4 rounded-md border border-success/30 bg-success-light px-4 py-3 text-sm font-medium text-success">
            {successMessage}
          </div>
        )}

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

        {activeTab === 'ongoing' && (
          <TravelAgentDealsOngoingTab deals={deals.filter((deal) => deal.tab === 'ongoing')} />
        )}
        {activeTab === 'completed' && (
          <TravelAgentDealsCompletedTab deals={deals.filter((deal) => deal.tab === 'completed')} />
        )}
      </div>
    </div>
  )
}

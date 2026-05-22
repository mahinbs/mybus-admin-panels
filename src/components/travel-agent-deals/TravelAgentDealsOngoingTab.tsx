import { ONGOING_DEAL_COLUMNS } from '../../data/travelAgentDealsMock.ts'
import AgentDealsListSection from './AgentDealsListSection.tsx'
import AgentDealsSummary from './AgentDealsSummary.tsx'

export default function TravelAgentDealsOngoingTab() {
  return (
    <div className="mt-6 space-y-4">
      <AgentDealsSummary />
      <AgentDealsListSection
        tab="ongoing"
        columns={ONGOING_DEAL_COLUMNS}
        showStatusToggle
      />
    </div>
  )
}

import { ONGOING_DEAL_COLUMNS } from '../../data/travelAgentDealsMock.ts'
import type { AgentDeal } from '../../data/travelAgentDealsMock.ts'
import AgentDealsListSection from './AgentDealsListSection.tsx'
import AgentDealsSummary from './AgentDealsSummary.tsx'

type TravelAgentDealsOngoingTabProps = {
  deals: AgentDeal[]
}

export default function TravelAgentDealsOngoingTab({ deals }: TravelAgentDealsOngoingTabProps) {
  return (
    <div className="mt-6 space-y-4">
      <AgentDealsSummary dealsCreated={deals.length} />
      <AgentDealsListSection
        tab="ongoing"
        columns={ONGOING_DEAL_COLUMNS}
        showStatusToggle
        deals={deals}
      />
    </div>
  )
}

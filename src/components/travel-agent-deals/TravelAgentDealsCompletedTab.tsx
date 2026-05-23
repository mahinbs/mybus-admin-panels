import { COMPLETED_DEAL_COLUMNS } from '../../data/travelAgentDealsMock.ts'
import type { AgentDeal } from '../../data/travelAgentDealsMock.ts'
import AgentDealsListSection from './AgentDealsListSection.tsx'

type TravelAgentDealsCompletedTabProps = {
  deals: AgentDeal[]
}

export default function TravelAgentDealsCompletedTab({ deals }: TravelAgentDealsCompletedTabProps) {
  return (
    <div className="mt-6">
      <AgentDealsListSection tab="completed" columns={COMPLETED_DEAL_COLUMNS} deals={deals} />
    </div>
  )
}

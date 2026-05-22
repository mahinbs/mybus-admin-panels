import { COMPLETED_DEAL_COLUMNS } from '../../data/travelAgentDealsMock.ts'
import AgentDealsListSection from './AgentDealsListSection.tsx'

export default function TravelAgentDealsCompletedTab() {
  return (
    <div className="mt-6">
      <AgentDealsListSection tab="completed" columns={COMPLETED_DEAL_COLUMNS} />
    </div>
  )
}

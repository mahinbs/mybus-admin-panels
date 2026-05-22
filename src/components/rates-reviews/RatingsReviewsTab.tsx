import AggregateRatingBreakupCard from './AggregateRatingBreakupCard.tsx'
import AggregateRatingTrendCard from './AggregateRatingTrendCard.tsx'
import RatedServicesTable from './RatedServicesTable.tsx'

export default function RatingsReviewsTab() {
  return (
    <div className="mt-6 space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <AggregateRatingTrendCard />
        <AggregateRatingBreakupCard />
      </div>
      <RatedServicesTable />
    </div>
  )
}

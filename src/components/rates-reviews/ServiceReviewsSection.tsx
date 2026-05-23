import { ChevronDown, Search, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getServiceReviews,
  SERVICE_RATING_FILTERS,
  SERVICE_REVIEW_DATE_RANGES,
  SERVICE_REVIEW_STATUS_FILTERS,
  type RatedService,
  type ServiceReview,
} from '../../data/ratesReviewsMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'

type ServiceReviewsSectionProps = {
  service: RatedService
}

export default function ServiceReviewsSection({ service }: ServiceReviewsSectionProps) {
  const [activeTab, setActiveTab] = useState<'reviews' | 'no-ratings'>('reviews')
  const [pnrQuery, setPnrQuery] = useState('')
  const [status, setStatus] = useState<string>(SERVICE_REVIEW_STATUS_FILTERS[0])
  const [ratingFilter, setRatingFilter] = useState<string>(SERVICE_RATING_FILTERS[0])
  const [dateRange, setDateRange] = useState<string>(SERVICE_REVIEW_DATE_RANGES[0])
  const [dateOpen, setDateOpen] = useState(false)

  const allReviews = useMemo(() => getServiceReviews(service), [service])

  const reviews = useMemo(() => {
    let list = [...allReviews]
    const query = pnrQuery.trim().toLowerCase()

    if (query) {
      list = list.filter(
        (review) =>
          review.pnr.toLowerCase().includes(query) ||
          review.passengerName.toLowerCase().includes(query) ||
          review.phone.includes(query.replace(/\s/g, '')),
      )
    }
    if (status !== 'All') {
      list = list.filter((review) => review.status === status)
    }
    if (ratingFilter !== 'All') {
      list = list.filter((review) => review.rating === Number(ratingFilter))
    }

    return list
  }, [allReviews, pnrQuery, status, ratingFilter])

  return (
    <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap gap-4 border-b border-secondary-200 px-4">
        <button
          type="button"
          onClick={() => setActiveTab('reviews')}
          className={`relative py-3 text-sm font-medium ${
            activeTab === 'reviews' ? 'font-bold text-ink' : 'text-ink-muted hover:text-ink'
          }`}
        >
          Rating &amp; reviews ({allReviews.length})
          {activeTab === 'reviews' && (
            <span className="absolute bottom-0 left-0 h-[3px] w-full bg-primary" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('no-ratings')}
          className={`relative py-3 text-sm font-medium ${
            activeTab === 'no-ratings' ? 'font-bold text-ink' : 'text-ink-muted hover:text-ink'
          }`}
        >
          No ratings
          {activeTab === 'no-ratings' && (
            <span className="absolute bottom-0 left-0 h-[3px] w-full bg-primary" />
          )}
        </button>
      </div>

      {activeTab === 'reviews' ? (
        <>
          <div className="flex flex-col gap-3 border-b border-secondary-100 px-4 py-3 lg:flex-row lg:flex-wrap lg:items-end">
            <div className="relative min-w-0 flex-1 sm:max-w-[220px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={pnrQuery}
                onChange={(e) => setPnrQuery(e.target.value)}
                placeholder="Search PNR"
                className="w-full rounded-md border border-secondary-200 bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            <FilterDropdown
              prefixLabel="Status"
              value={status}
              options={[...SERVICE_REVIEW_STATUS_FILTERS]}
              onChange={setStatus}
            />
            <FilterDropdown
              prefixLabel="Rating"
              value={ratingFilter}
              options={[...SERVICE_RATING_FILTERS]}
              onChange={setRatingFilter}
            />

            <div className="relative">
              <button
                type="button"
                onClick={() => setDateOpen((open) => !open)}
                className="flex w-full items-center justify-between gap-2 rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink sm:w-auto"
              >
                {dateRange}
                <ChevronDown className="h-4 w-4 text-ink-muted" />
              </button>
              {dateOpen && (
                <>
                  <button
                    type="button"
                    className="fixed inset-0 z-10"
                    aria-label="Close date range menu"
                    onClick={() => setDateOpen(false)}
                  />
                  <ul className="absolute left-0 z-20 mt-1 min-w-[160px] rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                    {SERVICE_REVIEW_DATE_RANGES.map((range) => (
                      <li key={range}>
                        <button
                          type="button"
                          onClick={() => {
                            setDateRange(range)
                            setDateOpen(false)
                          }}
                          className={`w-full px-3 py-2 text-left text-sm hover:bg-surface-muted ${
                            dateRange === range ? 'font-semibold text-primary' : 'text-ink'
                          }`}
                        >
                          {range}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <button
              type="button"
              className="w-full rounded-md bg-secondary-200 px-4 py-2 text-sm font-semibold text-ink-muted sm:ml-auto sm:w-auto"
            >
              Send Excel
            </button>
          </div>

          <div className="hidden overflow-x-auto lg:block">
            <ReviewsTable reviews={reviews} serviceId={service.id} />
          </div>
          <div className="lg:hidden">
            <ReviewsCards reviews={reviews} serviceId={service.id} />
          </div>
        </>
      ) : (
        <div className="px-4 py-10 text-center text-sm text-ink-muted">
          No unrated passengers found for this service in the selected period.
        </div>
      )}
    </section>
  )
}

function ReviewsTable({
  reviews,
  serviceId,
}: {
  reviews: ServiceReview[]
  serviceId: string
}) {
  return (
    <table className="w-full min-w-[960px] text-left text-sm">
      <thead>
        <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
          <th className="px-4 py-3">Passenger</th>
          <th className="px-4 py-3">Source-Destination</th>
          <th className="px-4 py-3">PNR</th>
          <th className="px-4 py-3">Travel date</th>
          <th className="px-4 py-3">Rating</th>
          <th className="px-4 py-3">Status</th>
          <th className="px-4 py-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody>
        {reviews.map((review) => (
          <ReviewRow key={review.id} review={review} serviceId={serviceId} />
        ))}
      </tbody>
    </table>
  )
}

function ReviewsCards({
  reviews,
  serviceId,
}: {
  reviews: ServiceReview[]
  serviceId: string
}) {
  if (reviews.length === 0) {
    return <p className="px-4 py-8 text-center text-sm text-ink-muted">No reviews found.</p>
  }

  return (
    <ul className="divide-y divide-secondary-100">
      {reviews.map((review) => (
        <li key={review.id} className="space-y-3 px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-ink">{review.passengerName}</p>
              <p className="text-xs text-ink-muted">{review.phone}</p>
            </div>
            <ReviewRating value={review.rating} />
          </div>
          <dl className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <dt className="text-ink-muted">Source-Destination</dt>
              <dd className="font-medium text-ink">{review.sourceDestination}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">PNR</dt>
              <dd className="font-medium text-ink">{review.pnr}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-ink-muted">Travel date</dt>
              <dd className="font-medium text-ink">{review.travelDate}</dd>
            </div>
          </dl>
          <div className="flex items-center justify-between">
            <ReviewStatus status={review.status} />
            <ReviewActionButton serviceId={serviceId} reviewId={review.id} />
          </div>
        </li>
      ))}
    </ul>
  )
}

function ReviewRow({ review, serviceId }: { review: ServiceReview; serviceId: string }) {
  return (
    <tr className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/50">
      <td className="px-4 py-3">
        <p className="font-medium text-ink">{review.passengerName}</p>
        <p className="text-xs text-ink-muted">{review.phone}</p>
      </td>
      <td className="px-4 py-3 text-ink">{review.sourceDestination}</td>
      <td className="px-4 py-3 font-medium text-ink">{review.pnr}</td>
      <td className="px-4 py-3 text-ink">{review.travelDate}</td>
      <td className="px-4 py-3">
        <ReviewRating value={review.rating} />
      </td>
      <td className="px-4 py-3">
        <ReviewStatus status={review.status} />
      </td>
      <td className="px-4 py-3 text-right">
        <ReviewActionButton serviceId={serviceId} reviewId={review.id} />
      </td>
    </tr>
  )
}

function ReviewRating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
      <Star className="h-3.5 w-3.5 fill-warning text-warning" />
      {value}
    </span>
  )
}

function ReviewStatus({ status }: { status: ServiceReview['status'] }) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
        status === 'Replied'
          ? 'bg-success-light text-success'
          : 'bg-secondary-100 text-ink-muted'
      }`}
    >
      {status}
    </span>
  )
}

function ReviewActionButton({
  serviceId,
  reviewId,
}: {
  serviceId: string
  reviewId: string
}) {
  return (
    <Link
      to={`/rates-reviews/services/${serviceId}/reviews/${reviewId}`}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-primary-200 text-primary hover:bg-primary-50"
      aria-label="View review details"
    >
      →
    </Link>
  )
}

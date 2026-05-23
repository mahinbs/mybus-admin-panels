import {
  ArrowLeft,
  Bed,
  Camera,
  Cookie,
  Droplets,
  Flag,
  Lightbulb,
  MessageSquare,
  Plug,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import { getServiceReviewById } from '../data/ratesReviewsMock.ts'
import { RatingBadge } from '../components/rates-reviews/StarRating.tsx'

const AMENITY_ICONS = {
  'Water Bottle': Droplets,
  Snacks: Cookie,
  'Charging Point': Plug,
  'Reading Light': Lightbulb,
  Pillow: Bed,
  CCTV: Camera,
  'Bed Sheet': Bed,
} as const

function DetailCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="border-b border-secondary-200 bg-secondary-50 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">{title}</h2>
      </div>
      <div className="px-4 py-4">{children}</div>
    </section>
  )
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-ink-muted">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
    </div>
  )
}

export default function ReviewDetailsPage() {
  const { serviceId, reviewId } = useParams<{ serviceId: string; reviewId: string }>()
  const [journeyTab, setJourneyTab] = useState<'amenities' | 'notes'>('amenities')
  const [policyTab, setPolicyTab] = useState<'cancellation' | 'travel'>('cancellation')
  const [challengeReason, setChallengeReason] = useState('')

  const detail =
    serviceId && reviewId ? getServiceReviewById(serviceId, reviewId) : null

  if (!detail) {
    return <Navigate to="/rates-reviews" replace />
  }

  const { review, service } = detail
  const canChallenge = challengeReason.trim().length > 0

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <div className="space-y-4 px-4 py-4 lg:space-y-6 lg:px-6 lg:py-5">
        <Link
          to={`/rates-reviews/services/${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          More details
        </Link>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-6">
          <div className="space-y-4">
            <DetailCard title="Passenger details">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <DetailField label="Passenger Name" value={review.passengerName} />
                <DetailField label="Contact no." value={review.phone} />
                <DetailField label="PNR" value={review.pnr} />
                <DetailField label="Time of rating" value={detail.timeOfRating} />
                <DetailField label="Boarding point" value={detail.boardingPoint} />
                <DetailField label="Dropping point" value={detail.droppingPoint} />
                <DetailField label="Total fare" value={detail.totalFare} />
                <DetailField label="Total seat" value={detail.totalSeat} />
              </dl>
            </DetailCard>

            <DetailCard title="Service details">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField
                  label="Source - Destination"
                  value={review.sourceDestination}
                />
                <DetailField label="Departure time" value={detail.departureTime} />
                <DetailField label="Bus no." value={detail.busNumber} />
                <DetailField label="Bus type" value={service.busType} />
                <DetailField
                  label="Staff name & contact"
                  value={`${detail.staffName} (${detail.staffContact})`}
                />
              </dl>
            </DetailCard>

            <DetailCard title="Journey details">
              <div className="flex flex-wrap gap-4 border-b border-secondary-100 pb-3">
                <button
                  type="button"
                  onClick={() => setJourneyTab('amenities')}
                  className={`text-sm font-semibold ${
                    journeyTab === 'amenities' ? 'text-primary' : 'text-ink-muted'
                  }`}
                >
                  Amenities
                </button>
                <button
                  type="button"
                  onClick={() => setJourneyTab('notes')}
                  className={`text-sm font-semibold ${
                    journeyTab === 'notes' ? 'text-primary' : 'text-ink-muted'
                  }`}
                >
                  Service notes
                </button>
              </div>

              {journeyTab === 'amenities' ? (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {detail.amenities.map((amenity) => {
                    const Icon = AMENITY_ICONS[amenity as keyof typeof AMENITY_ICONS] ?? Bed
                    return (
                      <div
                        key={amenity}
                        className="flex flex-col items-center rounded-lg border border-secondary-100 bg-surface-muted/50 px-3 py-4 text-center"
                      >
                        <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                        <span className="mt-2 text-xs font-medium text-ink">{amenity}</span>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPolicyTab('cancellation')}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        policyTab === 'cancellation'
                          ? 'bg-primary text-ink-inverse'
                          : 'bg-secondary-100 text-ink-muted'
                      }`}
                    >
                      Cancellation policy
                    </button>
                    <button
                      type="button"
                      onClick={() => setPolicyTab('travel')}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        policyTab === 'travel'
                          ? 'bg-primary text-ink-inverse'
                          : 'bg-secondary-100 text-ink-muted'
                      }`}
                    >
                      Travel Related Policy
                    </button>
                  </div>

                  {policyTab === 'cancellation' ? (
                    <>
                      <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[420px] text-left text-sm">
                          <thead>
                            <tr className="border-b border-secondary-200 text-xs font-semibold text-ink-muted">
                              <th className="px-3 py-2">Cancellation time</th>
                              <th className="px-3 py-2">Cancellation charges</th>
                            </tr>
                          </thead>
                          <tbody>
                            {detail.cancellationRows.map((row) => (
                              <tr key={row.time} className="border-b border-secondary-100">
                                <td className="px-3 py-2 text-ink">{row.time}</td>
                                <td className="px-3 py-2 font-medium text-ink">{row.charge}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                        {detail.cancellationNotes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="mt-4 text-sm text-ink-muted">
                      Travel related policies include ID proof requirements, luggage limits, and
                      reporting time at boarding points.
                    </p>
                  )}
                </div>
              )}
            </DetailCard>
          </div>

          <aside className="space-y-4">
            <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
              <div className="border-b border-secondary-200 bg-secondary-50 px-4 py-3">
                <h2 className="text-sm font-bold text-ink">Rating &amp; review</h2>
              </div>

              <div className="space-y-5 px-4 py-4">
                <div>
                  <p className="text-xs font-semibold text-ink-muted">Rating given</p>
                  <div className="mt-2">
                    <RatingBadge
                      rating={review.rating}
                      tone={review.rating >= 4 ? 'good' : 'average'}
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-ink-muted">Passenger Experience</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {detail.experienceTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-danger/30 bg-danger-light px-2 py-1 text-xs font-semibold text-danger"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-ink-muted">Review by passenger</p>
                  <div className="mt-2 rounded-md border border-secondary-200 bg-surface-muted px-3 py-3 text-sm text-ink">
                    {detail.comment}
                  </div>
                  <button
                    type="button"
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-primary px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary-50 sm:w-auto"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Reply
                  </button>
                </div>

                <div className="border-t border-secondary-100 pt-4">
                  <p className="text-sm font-bold text-ink">Do you disagree with customer?</p>
                  <label className="mt-3 block">
                    <span className="text-xs font-semibold text-ink-muted">
                      Reason for challenge
                    </span>
                    <textarea
                      value={challengeReason}
                      onChange={(e) => setChallengeReason(e.target.value.slice(0, 1024))}
                      rows={4}
                      className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                    <span className="mt-1 block text-right text-xs text-ink-muted">
                      {challengeReason.length}/1024
                    </span>
                  </label>
                  <p className="mt-2 text-xs text-ink-muted">
                    Once you submit, our team will review and take action within the next 24 hours.
                  </p>
                  <button
                    type="button"
                    disabled={!canChallenge}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-secondary-200 px-4 py-2.5 text-sm font-semibold text-ink-muted disabled:cursor-not-allowed enabled:bg-primary enabled:text-ink-inverse enabled:hover:bg-primary-dark"
                  >
                    <Flag className="h-4 w-4" />
                    Challenge review
                  </button>
                  <div className="mt-3 flex items-start gap-2 rounded-md border border-warning/30 bg-warning-light px-3 py-2.5">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                    <p className="text-xs text-ink">
                      {detail.challengesRemaining} challenges remaining this month
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}

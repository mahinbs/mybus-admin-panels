import {
  Banknote,
  ChevronRight,
  Hourglass,
  Star,
  Ticket,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  OFFER_STATUS_FILTERS,
  OFFER_TYPE_FILTERS,
  ONGOING_OFFERS,
} from '../../data/myDealsMock.ts'
import FilterPills from './FilterPills.tsx'

function SummaryCard({
  icon: Icon,
  iconBg,
  value,
  label,
}: {
  icon: typeof Ticket
  iconBg: string
  value: string
  label: string
}) {
  return (
    <div className="flex flex-1 items-center gap-4 rounded-lg border border-secondary-200 bg-surface px-5 py-4 shadow-soft">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${iconBg}`}
      >
        <Icon className="h-6 w-6 text-ink-inverse" strokeWidth={1.75} />
      </div>
      <div>
        <p className="text-2xl font-bold text-ink">{value}</p>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          {label}
        </p>
      </div>
    </div>
  )
}

export default function OngoingTab() {
  const [offerType, setOfferType] = useState<string>(OFFER_TYPE_FILTERS[0])
  const [offerStatus, setOfferStatus] = useState<string>(OFFER_STATUS_FILTERS[0])

  const filteredOffers = useMemo(() => {
    return ONGOING_OFFERS.filter((offer) => {
      const typeMatch =
        offerType === 'All' ||
        offer.offerType === offerType ||
        (offerType === 'First Time' && offer.offerName === 'First Booking')
      const statusMatch =
        offerStatus === 'All' ||
        (offerStatus === 'Active' && offer.statusOn) ||
        (offerStatus === 'Inactive' && !offer.statusOn)
      return typeMatch && statusMatch
    })
  }, [offerType, offerStatus])

  return (
    <div className="mt-6 space-y-6">
      <div className="space-y-3">
        <FilterPills
          label="Offer Type"
          options={OFFER_TYPE_FILTERS}
          value={offerType}
          onChange={setOfferType}
        />
        <FilterPills
          label="Offer Status"
          options={OFFER_STATUS_FILTERS}
          value={offerStatus}
          onChange={setOfferStatus}
        />
      </div>

      <section>
        <h2 className="mb-3 text-sm font-bold text-ink">Summary (Last 2 weeks)</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <SummaryCard
            icon={Ticket}
            iconBg="bg-teal-600"
            value="0"
            label="Campaigns"
          />
          <SummaryCard
            icon={Star}
            iconBg="bg-primary-400"
            value="0"
            label="Offers Used (Seats Booked)"
          />
          <SummaryCard
            icon={Banknote}
            iconBg="bg-primary-600"
            value="0"
            label="Coupon Cost Per Seat"
          />
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
        <div className="hidden border-b border-secondary-200 bg-secondary-50 lg:grid lg:grid-cols-[minmax(180px,1.4fr)_minmax(160px,1fr)_minmax(120px,0.8fr)_minmax(180px,1fr)_minmax(100px,0.6fr)_32px]">
          {['Offer Details', 'Duration', 'Route', 'Services', 'Status', ''].map(
            (col) => (
              <div
                key={col || 'chev'}
                className="px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-ink-muted"
              >
                {col}
              </div>
            ),
          )}
        </div>

        {filteredOffers.length === 0 ? (
          <p className="px-4 py-12 text-center text-sm text-ink-muted">
            No offers match the selected filters.
          </p>
        ) : (
          <ul className="divide-y divide-secondary-100">
            {filteredOffers.map((offer) => (
              <li
                key={offer.id}
                className="grid gap-4 p-4 lg:grid-cols-[minmax(180px,1.4fr)_minmax(160px,1fr)_minmax(120px,0.8fr)_minmax(180px,1fr)_minmax(100px,0.6fr)_32px] lg:items-center lg:gap-0 lg:p-0"
              >
                <div className="flex gap-3 px-0 lg:px-4 lg:py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-secondary-200 bg-surface-muted">
                    <Hourglass className="h-5 w-5 text-ink-muted" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{offer.discount}</p>
                    <p className="text-sm text-ink">{offer.offerName}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Campaign Code: {offer.campaignCode}
                    </p>
                  </div>
                </div>

                <div className="lg:px-4 lg:py-4">
                  <p className="text-sm font-bold text-ink">{offer.durationDays} days</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{offer.dateRange}</p>
                  <button
                    type="button"
                    className="mt-2 rounded bg-success px-3 py-1 text-xs font-bold text-ink-inverse hover:opacity-90"
                  >
                    Copy
                  </button>
                </div>

                <div className="lg:px-4 lg:py-4">
                  <p className="text-sm font-bold text-ink">{offer.routeCount}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{offer.route}</p>
                </div>

                <div className="lg:px-4 lg:py-4">
                  <p className="text-sm font-bold text-ink">{offer.serviceCount}</p>
                  <p className="mt-0.5 text-xs leading-snug text-ink-muted">
                    {offer.serviceDetail}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 lg:px-4 lg:py-4">
                  <div className="flex flex-col items-center gap-1">
                    <button
                      type="button"
                      className={`flex flex-col items-center gap-0.5 rounded px-2 py-1 ${
                        !offer.statusOn ? 'opacity-100' : 'opacity-40'
                      }`}
                      aria-pressed={!offer.statusOn}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                          !offer.statusOn
                            ? 'border-danger bg-danger-light text-danger'
                            : 'border-secondary-200 bg-surface text-ink-muted'
                        }`}
                      >
                        <X className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase ${
                          !offer.statusOn ? 'text-danger' : 'text-ink-muted'
                        }`}
                      >
                        Off
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`flex flex-col items-center gap-0.5 rounded px-2 py-1 ${
                        offer.statusOn ? 'opacity-100' : 'opacity-40'
                      }`}
                      aria-pressed={offer.statusOn}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                          offer.statusOn
                            ? 'border-success bg-success-light text-success'
                            : 'border-secondary-200 bg-surface text-ink-muted'
                        }`}
                      >
                        <span className="text-xs font-bold">ON</span>
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase ${
                          offer.statusOn ? 'text-success' : 'text-ink-muted'
                        }`}
                      >
                        On
                      </span>
                    </button>
                  </div>
                  <ChevronRight className="hidden h-5 w-5 shrink-0 text-secondary-300 lg:block" />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

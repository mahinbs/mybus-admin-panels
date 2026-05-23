import { Check, UserCog } from 'lucide-react'
import { useState } from 'react'
import FeatureIllustration from '../components/seatseller/FeatureIllustration.tsx'
import SeatSellerTermsModal from '../components/seatseller/SeatSellerTermsModal.tsx'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import {
  SEATSELLER_BENEFITS,
  SEATSELLER_FEATURES,
  SEATSELLER_PRICING,
} from '../data/seatsellerMock.ts'
import { setSeatSellerProgramActive } from '../data/travelAgentDealsMock.ts'

export default function SeatSellerTravelAgentsPage() {
  const [termsOpen, setTermsOpen] = useState(false)
  const [programEnabled, setProgramEnabled] = useState(false)

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <SeatSellerTermsModal
        open={termsOpen}
        onClose={() => setTermsOpen(false)}
        onAccept={() => {
      setProgramEnabled(true)
      setSeatSellerProgramActive(true)
    }}
      />

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-6">
        <div className="flex items-center gap-2">
          <UserCog className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">SeatSeller Travel Agents</h1>
        </div>

        {programEnabled && (
          <div className="rounded-md border border-success/30 bg-success-light px-4 py-3 text-sm font-medium text-success">
            SeatSeller Travel Agents program enabled successfully.
          </div>
        )}

        <section className="overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
          <div className="grid lg:grid-cols-2">
            <div className="space-y-8 bg-primary-50/80 px-6 py-8 lg:px-8 lg:py-10">
              {SEATSELLER_FEATURES.map((feature) => (
                <div key={feature.id} className="flex gap-4">
                  <FeatureIllustration type={feature.icon} />
                  <div className="min-w-0 pt-1">
                    <h3 className="text-sm font-bold leading-snug text-ink lg:text-base">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between px-6 py-8 lg:px-10 lg:py-10">
              <div>
                <h2 className="text-xl font-bold leading-snug text-primary lg:text-2xl lg:leading-tight">
                  Efficiently manage your top agents with{' '}
                  <span className="text-primary-dark">0 risk</span> and pass higher commissions
                  fully to them!
                </h2>

                <ul className="mt-6 flex flex-wrap gap-3">
                  {SEATSELLER_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="inline-flex items-center gap-2 rounded-full border border-secondary-200 bg-surface px-4 py-2 text-sm font-medium text-ink shadow-soft"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success-light">
                        <Check className="h-3 w-3 text-success" strokeWidth={3} />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-8 lg:mt-10">
                <span className="absolute -top-3 left-4 z-10 rounded bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-inverse">
                  {SEATSELLER_PRICING.badge}
                </span>
                <div className="flex flex-col gap-4 rounded-lg border-2 border-primary bg-surface px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-4">
                  <p className="text-sm text-ink sm:pr-4">
                    Pay only{' '}
                    <strong className="text-base text-ink">
                      {SEATSELLER_PRICING.feePercent}
                    </strong>{' '}
                    <span className="text-ink-muted">{SEATSELLER_PRICING.note}</span>
                  </p>
                  <button
                    type="button"
                    disabled={programEnabled}
                    onClick={() => setTermsOpen(true)}
                    className="shrink-0 rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted"
                  >
                    {programEnabled ? 'Program enabled' : 'Enable program'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <p className="text-xs text-ink-muted">MY BUS Admin · Travel Agent Programs</p>
      </div>
    </div>
  )
}

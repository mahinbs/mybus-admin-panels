import type { LucideIcon } from 'lucide-react'
import {
  AlarmClock,
  Armchair,
  Clock,
  Hourglass,
  Pencil,
  RotateCcw,
  Users,
} from 'lucide-react'
import {
  CAMPAIGN_TYPES,
  RECOMMENDED_SERVICES,
  type CampaignType,
} from '../../data/myDealsMock.ts'

const CAMPAIGN_ICONS: Record<CampaignType['icon'], LucideIcon> = {
  clock: Clock,
  alarm: AlarmClock,
  seat: Armchair,
  hourglass: Hourglass,
  return: RotateCcw,
  pencil: Pencil,
  group: Users,
}

function LoggedInBadge() {
  return (
    <span className="absolute left-3 top-3 rounded border border-primary-300 bg-primary-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary-dark">
      Logged-in
    </span>
  )
}

export default function CreateNewTab() {
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-3">
      {/* Campaign types */}
      <section className="lg:col-span-2">
        <h2 className="text-sm font-bold text-ink">
          Choose a campaign type from below
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {CAMPAIGN_TYPES.map((campaign) => {
            const Icon = CAMPAIGN_ICONS[campaign.icon]
            return (
              <button
                key={campaign.id}
                type="button"
                className="relative flex flex-col rounded-lg border border-secondary-200 bg-surface p-5 text-left shadow-soft transition hover:border-primary-200 hover:shadow-card"
              >
                {campaign.loggedInOnly && <LoggedInBadge />}
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-lg border border-secondary-200 bg-surface-muted ${
                    campaign.loggedInOnly ? 'mt-6' : ''
                  }`}
                >
                  <Icon className="h-7 w-7 text-ink" strokeWidth={1.25} />
                </div>
                <h3 className="text-sm font-bold text-ink">{campaign.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {campaign.description}
                </p>
              </button>
            )
          })}
        </div>
      </section>

      {/* Recommended sidebar */}
      <aside className="lg:col-span-1">
        <div className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <h2 className="border-b border-secondary-200 px-4 py-3 text-sm font-bold text-ink">
            Recommended MY Deal
          </h2>

          <div className="relative h-28 overflow-hidden">
            <img
              src="/bus-seats.jpg"
              alt="Bus interior with passenger seats"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4a0e2e]/90 via-[#6b1b4a]/70 to-transparent" />
            <p className="absolute bottom-3 left-3 right-3 text-sm font-bold leading-snug text-ink-inverse">
              35 services identified with low selling seats
            </p>
          </div>

          <ul className="max-h-[280px] divide-y divide-secondary-100 overflow-y-auto">
            {RECOMMENDED_SERVICES.map((service) => (
              <li key={service.id} className="px-4 py-3">
                <p className="text-sm font-bold text-ink">
                  {service.time}, {service.route}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {service.seatsSold} out of {service.totalSeats} seats
                </p>
              </li>
            ))}
          </ul>

          <div className="border-t border-secondary-200 p-4">
            <button
              type="button"
              className="w-full rounded-md bg-primary py-3 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
            >
              View all services to create MY Deal
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}

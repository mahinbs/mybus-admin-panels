import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import { MY_ACCOUNT_DETAILS } from '../data/accountMock.ts'

export default function MyAccountPage() {
  return (
    <div className="-m-4 min-w-0 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <div className="bg-secondary-100/80 px-3 py-3 sm:px-4 lg:px-6">
        <h1 className="text-base font-bold text-ink sm:text-lg">My Account</h1>
      </div>

      <div className="px-3 py-4 sm:px-4 lg:px-6 lg:py-6">
        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          {/* Desktop: two-column table */}
          <dl className="hidden md:grid md:grid-cols-[minmax(140px,220px)_1fr]">
            {MY_ACCOUNT_DETAILS.map((row, index) => (
              <div
                key={row.label}
                className={`contents ${index < MY_ACCOUNT_DETAILS.length - 1 ? '' : ''}`}
              >
                <dt
                  className={`border-b border-secondary-100 bg-secondary-50/50 px-4 py-3.5 text-sm font-semibold text-ink ${
                    index === MY_ACCOUNT_DETAILS.length - 1 ? 'md:border-b-0' : ''
                  }`}
                >
                  {row.label}
                </dt>
                <dd
                  className={`border-b border-secondary-100 px-4 py-3.5 text-sm text-ink ${
                    index === MY_ACCOUNT_DETAILS.length - 1 ? 'md:border-b-0' : ''
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Mobile: stacked cards */}
          <ul className="divide-y divide-secondary-100 md:hidden">
            {MY_ACCOUNT_DETAILS.map((row) => (
              <li key={row.label} className="px-3 py-3.5 sm:px-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {row.label}
                </p>
                <p className="mt-1 break-words text-sm text-ink">{row.value}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

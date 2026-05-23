import { Info, Megaphone, Smartphone, X } from 'lucide-react'
import { useState } from 'react'
import SponsoredFulfilledTab from '../components/sponsored/SponsoredFulfilledTab.tsx'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import SponsoredLiveTab from '../components/sponsored/SponsoredLiveTab.tsx'
import WhySponsoredAdsModal from '../components/sponsored/WhySponsoredAdsModal.tsx'
import CreateSponsoredCampaignModal from '../components/sponsored/CreateSponsoredCampaignModal.tsx'
import {
  RECOMMENDED_ROUTES,
  SPONSORED_TABS,
  SUMMARY_STATS,
  type RecommendedRoute,
} from '../data/sponsoredMock.ts'

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export default function SponsoredListingPage() {
  const [activeTab, setActiveTab] = useState<(typeof SPONSORED_TABS)[number]['id']>('dashboard')
  const [bannerVisible, setBannerVisible] = useState(true)
  const [whyAdsOpen, setWhyAdsOpen] = useState(false)
  const [createCampaignOpen, setCreateCampaignOpen] = useState(false)
  const [campaignPrefill, setCampaignPrefill] = useState<RecommendedRoute | null>(null)

  const openCreateCampaign = (route?: RecommendedRoute) => {
    setCampaignPrefill(route ?? null)
    setCreateCampaignOpen(true)
  }

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <WhySponsoredAdsModal open={whyAdsOpen} onClose={() => setWhyAdsOpen(false)} />
      <CreateSponsoredCampaignModal
        open={createCampaignOpen}
        prefill={campaignPrefill}
        onClose={() => {
          setCreateCampaignOpen(false)
          setCampaignPrefill(null)
        }}
      />
      <AgreementBanner />

      <div className="space-y-0 px-4 py-4 lg:px-6 lg:py-5">
        {/* Page header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-ink">Sponsored listing</h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setWhyAdsOpen(true)}
              className="text-sm font-medium text-primary hover:underline"
            >
              Why Sponsored Ads?
            </button>
            <button
              type="button"
              onClick={() => openCreateCampaign()}
              className="rounded-md bg-primary px-5 py-2 text-sm font-bold text-ink-inverse hover:bg-primary-dark"
            >
              Create campaign
            </button>
          </div>
        </div>

        {/* Tabs */}
        <nav className="mt-4 flex flex-wrap gap-6 border-b border-secondary-200">
          {SPONSORED_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? 'font-bold text-secondary-900'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-primary" />
              )}
            </button>
          ))}
        </nav>

        {activeTab === 'dashboard' && (
          <>
            {/* Promo banner */}
            {bannerVisible && (
              <div className="relative mt-4 overflow-hidden rounded-lg bg-gradient-to-r from-primary-100 via-primary-50 to-accent-muted px-5 py-5 sm:pr-48">
                <button
                  type="button"
                  onClick={() => setBannerVisible(false)}
                  className="absolute right-3 top-3 rounded p-1 text-ink-muted hover:bg-surface/50"
                  aria-label="Dismiss banner"
                >
                  <X className="h-5 w-5" />
                </button>
                <h2 className="text-lg font-bold text-primary-dark sm:text-xl">
                  Get 50% more service visibility with Sponsored Ads
                </h2>
                <p className="mt-1 max-w-xl text-sm text-ink-muted">
                  Achieve up-to 10X returns with sponsored listings.
                </p>
                <button
                  type="button"
                  onClick={() => setWhyAdsOpen(true)}
                  className="mt-4 rounded-md border-2 border-primary bg-surface px-4 py-2 text-sm font-semibold text-primary hover:bg-primary-50"
                >
                  More details
                </button>
                <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 sm:flex sm:items-center sm:gap-2">
                  <div className="rounded-lg border border-secondary-200 bg-surface p-2 shadow-soft">
                    <Smartphone className="h-8 w-5 text-primary" />
                  </div>
                  <div className="rounded-lg border border-secondary-200 bg-surface px-3 py-2 shadow-soft">
                    <Megaphone className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
            )}

            {/* Summary */}
            <section className="mt-6">
              <h2 className="mb-3 text-base font-bold text-ink">Summary</h2>
              <div className="grid grid-cols-2 gap-0 overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft lg:grid-cols-4">
                {SUMMARY_STATS.map((stat, i) => (
                  <div
                    key={stat.id}
                    className={`border-l-4 ${stat.accent} px-5 py-4 ${
                      i < SUMMARY_STATS.length - 1
                        ? 'border-b border-secondary-100 lg:border-b-0 lg:border-r'
                        : ''
                    }`}
                  >
                    <p className="text-3xl font-bold text-ink">{stat.value}</p>
                    <p className="mt-1 text-sm font-medium text-ink-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended routes */}
            <section className="mt-8">
              <h2 className="text-base font-bold text-ink">Recommended routes for you</h2>
              <div className="mt-3 flex gap-2 rounded-lg border border-amber-100 bg-amber-50/80 px-4 py-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                <p className="text-sm text-ink-muted">
                  Create sponsored listing for below routes and boost the visibility of your
                  services and earn more revenue.
                </p>
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full min-w-[900px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-secondary-200 bg-secondary-50">
                        {[
                          'Route',
                          'No. of services',
                          'Clicks',
                          'Cost per click',
                          'Total budget',
                          'Start Date',
                          'Campaign DOJs',
                          '',
                        ].map((col) => (
                          <th
                            key={col || 'action'}
                            className="px-4 py-3 text-xs font-semibold text-ink-muted"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary-100">
                      {RECOMMENDED_ROUTES.map((row) => (
                        <tr key={row.id} className="hover:bg-surface-muted/50">
                          <td className="px-4 py-3 font-medium text-ink">{row.route}</td>
                          <td className="px-4 py-3 text-ink">{row.services}</td>
                          <td className="px-4 py-3 text-ink">
                            {row.clicks.toLocaleString('en-IN')}
                          </td>
                          <td className="px-4 py-3 text-ink">
                            {formatCurrency(row.costPerClick)}
                          </td>
                          <td className="px-4 py-3 text-ink">
                            {formatCurrency(row.totalBudget)}
                          </td>
                          <td className="px-4 py-3 text-ink">{row.startDate}</td>
                          <td className="px-4 py-3 text-ink">{row.campaignDOJs}</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => openCreateCampaign(row)}
                              className="font-semibold text-primary hover:underline"
                            >
                              Create campaign
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile cards */}
                <ul className="divide-y divide-secondary-100 lg:hidden">
                  {RECOMMENDED_ROUTES.map((row) => (
                    <li key={row.id} className="p-4">
                      <p className="font-bold text-ink">{row.route}</p>
                      <dl className="mt-2 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <dt className="text-ink-muted">Services</dt>
                          <dd className="font-medium text-ink">{row.services}</dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Clicks</dt>
                          <dd className="font-medium text-ink">
                            {row.clicks.toLocaleString('en-IN')}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Cost/click</dt>
                          <dd className="font-medium text-ink">
                            {formatCurrency(row.costPerClick)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Budget</dt>
                          <dd className="font-medium text-ink">
                            {formatCurrency(row.totalBudget)}
                          </dd>
                        </div>
                      </dl>
                      <button
                        type="button"
                        onClick={() => openCreateCampaign(row)}
                        className="mt-3 text-sm font-semibold text-primary hover:underline"
                      >
                        Create campaign
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </>
        )}

        {activeTab === 'live' && <SponsoredLiveTab />}

        {activeTab === 'fulfilled' && <SponsoredFulfilledTab />}
      </div>
    </div>
  )
}

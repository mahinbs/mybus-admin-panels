import { Check, Image, Monitor, Smartphone } from 'lucide-react'
import { useState } from 'react'
import CreateBannerAdOffcanvas from '../components/banner/CreateBannerAdOffcanvas.tsx'
import { BANNER_PACKAGES, RECOMMENDED_BANNER_COLUMNS } from '../data/bannerAdsMock.ts'

function AdPreviewMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[280px]">
      <div className="rounded-xl border-2 border-secondary-200 bg-surface p-3 shadow-soft">
        <div className="mb-2 flex items-center gap-2 border-b border-secondary-100 pb-2">
          <div className="h-2 w-2 rounded-full bg-danger" />
          <div className="h-2 w-2 rounded-full bg-warning" />
          <div className="h-2 w-2 rounded-full bg-success" />
          <span className="ml-auto text-[10px] text-ink-muted">MY BUS</span>
        </div>
        <div className="mb-2 h-16 rounded-md bg-brand-gradient opacity-90" />
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded bg-secondary-100" />
          <div className="h-2 w-4/5 rounded bg-secondary-100" />
          <div className="h-2 w-3/5 rounded bg-secondary-100" />
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 rounded-lg border border-secondary-200 bg-surface p-2 shadow-md">
        <Smartphone className="h-10 w-6 text-primary" />
      </div>
      <div className="absolute -top-2 -left-2 rounded-lg border border-secondary-200 bg-surface p-2 shadow-md">
        <Monitor className="h-6 w-8 text-primary" />
      </div>
    </div>
  )
}

export default function BannerAdsPage() {
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <CreateBannerAdOffcanvas
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
      <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5 text-sm text-ink lg:px-6">
        Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
        <button
          type="button"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Click here
        </button>
      </div>

      <div className="space-y-6 px-4 py-6 lg:px-6 lg:py-8">
        {/* Hero */}
        <section className="overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
          <div className="grid items-center gap-8 p-6 lg:grid-cols-2 lg:p-10">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Image className="h-5 w-5 text-primary" strokeWidth={2} />
                <span className="text-sm font-semibold text-primary">Banner Ads</span>
              </div>
              <h1 className="text-2xl font-bold leading-tight text-ink lg:text-3xl">
                Exclusively in front of Thousands of users.
              </h1>
              <p className="mt-2 text-base text-ink-muted">
                Advertise on largest bus ticketing platform.
              </p>
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="mt-6 rounded-md bg-primary px-6 py-3 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
              >
                Create banner Ad
              </button>
            </div>
            <div className="flex justify-center lg:justify-end">
              <AdPreviewMockup />
            </div>
          </div>
        </section>

        {/* Recommended for you */}
        <section className="relative pt-6">
          <div
            className="absolute left-0 right-0 top-0 h-4 bg-surface"
            style={{
              clipPath:
                'polygon(0% 100%, 2% 0%, 4% 100%, 6% 0%, 8% 100%, 10% 0%, 12% 100%, 14% 0%, 16% 100%, 18% 0%, 20% 100%, 22% 0%, 24% 100%, 26% 0%, 28% 100%, 30% 0%, 32% 100%, 34% 0%, 36% 100%, 38% 0%, 40% 100%, 42% 0%, 44% 100%, 46% 0%, 48% 100%, 50% 0%, 52% 100%, 54% 0%, 56% 100%, 58% 0%, 60% 100%, 62% 0%, 64% 100%, 66% 0%, 68% 100%, 70% 0%, 72% 100%, 74% 0%, 76% 100%, 78% 0%, 80% 100%, 82% 0%, 84% 100%, 86% 0%, 88% 100%, 90% 0%, 92% 100%, 94% 0%, 96% 100%, 98% 0%, 100% 100%)',
            }}
          />
          <div className="relative overflow-hidden rounded-b-xl border border-t-0 border-secondary-200 bg-surface shadow-soft">
            <div className="border-b border-secondary-200 bg-primary-50 px-4 py-3">
              <h2 className="text-base font-bold text-ink">Recommended for you</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead>
                  <tr className="border-b border-secondary-200 bg-secondary-50">
                    {RECOMMENDED_BANNER_COLUMNS.map((col) => (
                      <th
                        key={col}
                        className="px-4 py-3 text-xs font-semibold text-ink-muted"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td
                      colSpan={RECOMMENDED_BANNER_COLUMNS.length}
                      className="px-4 py-12 text-center text-sm text-ink-muted"
                    >
                      No recommendations available at the moment.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Packages */}
        <section>
          <h2 className="mb-4 text-base font-bold text-ink">Packages for Banner Ads</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {BANNER_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-xl border border-secondary-200 bg-surface p-6 shadow-soft"
              >
                <h3 className="text-lg font-bold text-ink">{pkg.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{pkg.description}</p>
                <ul className="mt-5 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100">
                        <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                {/* <button
                  type="button"
                  className="mt-6 w-full rounded-md border-2 border-primary bg-surface py-2.5 text-sm font-bold text-primary transition hover:bg-primary-50"
                >
                  Choose {pkg.title}
                </button> */}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

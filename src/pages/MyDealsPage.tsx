import { Diamond, Percent, Tag } from 'lucide-react'
import { useState } from 'react'
import CreateNewTab from '../components/deals/CreateNewTab.tsx'
import OngoingTab from '../components/deals/OngoingTab.tsx'
import PerformanceTab from '../components/deals/PerformanceTab.tsx'
import RouteListTab from '../components/deals/RouteListTab.tsx'
import { DEAL_TABS } from '../data/myDealsMock.ts'

export default function MyDealsPage() {
  const [activeTab, setActiveTab] = useState<(typeof DEAL_TABS)[number]['id']>('performance')

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5 text-sm text-ink lg:px-6">
        Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
        <button
          type="button"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Click here
        </button>
      </div>

      <div className="space-y-0 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex items-center gap-2">
          <Tag className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">MY Deal</h1>
        </div>

        <nav className="mt-4 flex flex-wrap gap-6 border-b border-secondary-200">
          {DEAL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3 text-sm font-medium tracking-wide transition ${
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

        <div className="relative mt-4 overflow-hidden rounded-md bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100 px-5 py-3.5">
          <Percent
            className="pointer-events-none absolute right-4 top-1/2 h-16 w-16 -translate-y-1/2 text-amber-200/80"
            strokeWidth={1}
          />
          <div
            className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-30"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(251,191,36,0.15) 8px, rgba(251,191,36,0.15) 16px)',
            }}
          />
          <div className="relative flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="flex items-center gap-1 font-bold text-primary">
              <Percent className="h-4 w-4" />
              MY Deals 2.0
            </span>
            {['Rank Boost', 'Intelligent Recommendation', 'Better Visibility'].map(
              (feature) => (
                <span key={feature} className="flex items-center gap-1.5 text-ink">
                  <Diamond className="h-3 w-3 fill-primary text-primary" />
                  {feature}
                </span>
              ),
            )}
          </div>
        </div>

        {activeTab === 'performance' && <PerformanceTab />}
        {activeTab === 'create' && <CreateNewTab />}
        {activeTab === 'ongoing' && <OngoingTab />}
        {activeTab === 'routes' && <RouteListTab />}
      </div>
    </div>
  )
}

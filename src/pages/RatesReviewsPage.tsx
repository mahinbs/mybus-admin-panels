import { MessageSquare } from 'lucide-react'
import { useState } from 'react'
import NoRatingsTab from '../components/rates-reviews/NoRatingsTab.tsx'
import RatingsReviewsTab from '../components/rates-reviews/RatingsReviewsTab.tsx'
import { RNR_TABS, type RnrTabId } from '../data/ratesReviewsMock.ts'

export default function RatesReviewsPage() {
  const [activeTab, setActiveTab] = useState<RnrTabId>('ratings')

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
          <MessageSquare className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Ratings and Reviews</h1>
        </div>

        <nav className="mt-4 flex flex-wrap gap-6 border-b border-secondary-200">
          {RNR_TABS.map((tab) => (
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

        {activeTab === 'ratings' && <RatingsReviewsTab />}
        {activeTab === 'no-ratings' && <NoRatingsTab />}
      </div>
    </div>
  )
}

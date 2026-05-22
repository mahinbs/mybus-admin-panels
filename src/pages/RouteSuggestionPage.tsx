import { Route, Sparkles } from 'lucide-react'
import { useState } from 'react'
import RouteSuggestionBusIllustration from '../components/route-suggestion/RouteSuggestionBusIllustration.tsx'
import { ROUTE_SUGGESTION_BENEFITS } from '../data/routeSuggestionMock.ts'

const accentStyles = {
  primary: {
    border: 'border-t-primary',
    icon: 'bg-primary-100 text-primary',
  },
  success: {
    border: 'border-t-success',
    icon: 'bg-success-light text-success',
  },
  warning: {
    border: 'border-t-warning',
    icon: 'bg-warning-light text-warning',
  },
} as const

export default function RouteSuggestionPage() {
  const [sourceCity, setSourceCity] = useState('')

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

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Route suggestion</h1>
        </div>

        <section className="overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
          <div className="grid items-center gap-8 p-6 lg:grid-cols-[1fr_auto] lg:p-10">
            <div className="text-center lg:text-left">
              <h2 className="text-lg font-bold leading-snug text-ink lg:text-xl">
                Find routes to run services based on your preferences
              </h2>
              <div className="mx-auto mt-6 max-w-md lg:mx-0">
                <input
                  type="text"
                  value={sourceCity}
                  onChange={(e) => setSourceCity(e.target.value)}
                  placeholder="Enter the source city to search"
                  className="h-11 w-full rounded-md border border-secondary-200 px-4 text-sm text-ink outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  className="mt-4 w-full rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto"
                >
                  Suggest routes
                </button>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <RouteSuggestionBusIllustration />
            </div>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-3">
          {ROUTE_SUGGESTION_BENEFITS.map((benefit) => {
            const style = accentStyles[benefit.accent]
            return (
              <article
                key={benefit.id}
                className={`rounded-lg border border-secondary-200 border-t-4 bg-surface px-5 py-5 shadow-soft ${style.border}`}
              >
                <div
                  className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg ${style.icon}`}
                >
                  <Route className="h-4 w-4" strokeWidth={2} />
                </div>
                <h3 className="text-sm font-bold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {benefit.description}
                </p>
              </article>
            )
          })}
        </div>

        <p className="text-xs text-ink-muted">MY BUS Admin · Route intelligence</p>
      </div>
    </div>
  )
}

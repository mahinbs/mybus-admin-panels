import { ArrowLeft, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import ServiceRatingSummaryCard from '../components/rates-reviews/ServiceRatingSummaryCard.tsx'
import ServiceReviewsSection from '../components/rates-reviews/ServiceReviewsSection.tsx'
import {
  getRatedServiceById,
  getServiceRouteFilters,
} from '../data/ratesReviewsMock.ts'

export default function ServiceDetailsPage() {
  const { serviceId } = useParams<{ serviceId: string }>()
  const [routeFilter, setRouteFilter] = useState('All routes')
  const [routeOpen, setRouteOpen] = useState(false)

  const service = serviceId ? getRatedServiceById(serviceId) : undefined

  if (!service) {
    return <Navigate to="/rates-reviews" replace />
  }

  const routeOptions = getServiceRouteFilters(service)

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <div className="space-y-4 px-4 py-4 lg:space-y-6 lg:px-6 lg:py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <Link
              to="/rates-reviews"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Service details
            </Link>
            <h1 className="mt-2 text-lg font-bold text-ink sm:text-xl">
              {service.time}, {service.route}
            </h1>
            <p className="mt-1 text-sm text-ink-muted">{service.busType}</p>

            <div className="relative mt-4 max-w-xs">
              <label className="mb-1 block text-xs font-semibold text-ink-muted">
                Select routes
              </label>
              <button
                type="button"
                onClick={() => setRouteOpen((open) => !open)}
                className="flex w-full items-center justify-between rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
              >
                <span className="truncate">{routeFilter}</span>
                <ChevronDown className="ml-2 h-4 w-4 shrink-0 text-ink-muted" />
              </button>
              {routeOpen && (
                <>
                  <button
                    type="button"
                    className="fixed inset-0 z-10"
                    aria-label="Close route menu"
                    onClick={() => setRouteOpen(false)}
                  />
                  <ul className="absolute left-0 z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                    {routeOptions.map((option) => (
                      <li key={option}>
                        <button
                          type="button"
                          onClick={() => {
                            setRouteFilter(option)
                            setRouteOpen(false)
                          }}
                          className={`w-full px-3 py-2 text-left text-sm hover:bg-surface-muted ${
                            routeFilter === option ? 'font-semibold text-primary' : 'text-ink'
                          }`}
                        >
                          {option}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          <div className="w-full lg:max-w-md lg:shrink-0">
            <ServiceRatingSummaryCard service={service} />
          </div>
        </div>

        <ServiceReviewsSection service={service} />
      </div>
    </div>
  )
}

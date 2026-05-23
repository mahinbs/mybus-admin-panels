import { Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RATED_SERVICES,
  RNR_LOCATIONS,
  RNR_SORT_OPTIONS,
  ratingTone,
} from '../../data/ratesReviewsMock.ts'
import FilterDropdown from '../ui/FilterDropdown.tsx'
import { RatingBadge } from './StarRating.tsx'

export default function RatedServicesTable() {
  const [source, setSource] = useState<string>(RNR_LOCATIONS[0])
  const [destination, setDestination] = useState<string>(RNR_LOCATIONS[0])
  const [sortBy, setSortBy] = useState<string>(RNR_SORT_OPTIONS[0])

  const services = useMemo(() => {
    let list = [...RATED_SERVICES]

    if (source !== 'All') {
      list = list.filter((s) => s.route.startsWith(source) || s.route.includes(source))
    }
    if (destination !== 'All') {
      list = list.filter((s) => s.route.endsWith(destination) || s.route.includes(destination))
    }

    switch (sortBy) {
      case 'Sales Low':
        list.sort((a, b) => a.reviewCount - b.reviewCount)
        break
      case 'Rating High':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'Rating Low':
        list.sort((a, b) => a.rating - b.rating)
        break
      case 'Review count':
        list.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      default:
        list.sort((a, b) => b.reviewCount - a.reviewCount)
    }

    return list
  }, [source, destination, sortBy])

  return (
    <section className="rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-200 px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-ink">
            Services ({services.length})
          </h2>
          <p className="text-xs text-ink-muted">Last 180 days</p>
        </div>
        <button
          type="button"
          className="text-sm font-medium text-primary hover:underline"
        >
          View all ratings
        </button>
      </div>

      <div className="flex flex-wrap items-end gap-2 border-b border-secondary-100 px-4 py-3">
        <FilterDropdown
          prefixLabel="Source"
          value={source}
          options={[...RNR_LOCATIONS]}
          onChange={setSource}
          searchable
        />
        <FilterDropdown
          prefixLabel="Destination"
          value={destination}
          options={[...RNR_LOCATIONS]}
          onChange={setDestination}
          searchable
        />
        <FilterDropdown
          prefixLabel="Sort by"
          value={sortBy}
          options={[...RNR_SORT_OPTIONS]}
          onChange={setSortBy}
          variant="sort"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Rating value</th>
              <th className="px-4 py-3">Rating count</th>
              <th className="px-4 py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => {
              const tone = ratingTone(service.rating)
              return (
                <tr
                  key={service.id}
                  className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/50"
                >
                  <td className="px-4 py-4">
                    <p className="font-semibold text-ink">
                      {service.time}, {service.route}
                    </p>
                    <button
                      type="button"
                      className="mt-0.5 text-xs font-medium text-primary hover:underline"
                    >
                      Routes ({service.routeCount})
                    </button>
                    <p className="mt-1 text-xs text-ink-muted">{service.busType}</p>
                  </td>
                  <td className="px-4 py-4">
                    <RatingBadge rating={service.rating} tone={tone} />
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <Users className="h-4 w-4 text-ink-muted" />
                      {service.reviewCount.toLocaleString('en-IN')}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      to={`/rates-reviews/services/${service.id}`}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="border-t border-secondary-100 px-4 py-3 text-center text-xs text-ink-muted">
        No more data to load
      </p>
    </section>
  )
}

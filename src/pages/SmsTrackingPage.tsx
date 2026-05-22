import { Download, MessageSquare, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import GpsDonutCard from '../components/tracking/GpsDonutCard.tsx'
import TrackingLinkNotSentModal from '../components/tracking/TrackingLinkNotSentModal.tsx'
import FilterDropdown from '../components/ui/FilterDropdown.tsx'
import {
  SMS_FILTER_DESTINATIONS,
  SMS_FILTER_SOURCES,
  SMS_LINK_NOT_SENT_REASONS,
  SMS_LINK_SENT_CHART,
  SMS_STATUS_FILTERS,
  SMS_TODAY_SERVICES,
  type SmsServiceRow,
} from '../data/smsTrackingMock.ts'

export default function SmsTrackingPage() {
  const [source, setSource] = useState<string>(SMS_FILTER_SOURCES[0])
  const [destination, setDestination] = useState<string>(SMS_FILTER_DESTINATIONS[0])
  const [smsStatus, setSmsStatus] = useState<string>(SMS_STATUS_FILTERS[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [viewRow, setViewRow] = useState<SmsServiceRow | null>(null)

  const services = useMemo(() => {
    let list = [...SMS_TODAY_SERVICES]
    const q = searchQuery.trim().toLowerCase()

    if (q) {
      list = list.filter(
        (row) =>
          row.vehicleNo.toLowerCase().includes(q) ||
          row.route.toLowerCase().includes(q) ||
          row.routeCode.toLowerCase().includes(q),
      )
    }

    return list
  }, [searchQuery])

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <TrackingLinkNotSentModal row={viewRow} onClose={() => setViewRow(null)} />

      <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5 text-sm text-ink lg:px-6">
        Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
        <button
          type="button"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Click here
        </button>
      </div>

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">SMS Tracking</h1>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-ink">Today&apos;s Summary</h2>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <Download className="h-4 w-4" />
            Last 30 days report
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <GpsDonutCard title="Tracking link sent Vs Not sent" data={SMS_LINK_SENT_CHART} />
          <GpsDonutCard
            title="Reason for links not sent"
            data={SMS_LINK_NOT_SENT_REASONS}
            muted
          />
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary-200 px-4 py-3">
            <h2 className="text-sm font-bold text-ink">
              Today&apos;s Services All results ({services.length})
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <FilterDropdown
                prefixLabel="Source"
                value={source}
                options={[...SMS_FILTER_SOURCES]}
                onChange={setSource}
                valueOnly
              />
              <FilterDropdown
                prefixLabel="Destination"
                value={destination}
                options={[...SMS_FILTER_DESTINATIONS]}
                onChange={setDestination}
                valueOnly
              />
              <FilterDropdown
                prefixLabel="SMS"
                value={smsStatus}
                options={[...SMS_STATUS_FILTERS]}
                onChange={setSmsStatus}
                valueOnly
              />
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Vehicle No/ Route"
                  className="h-9 w-full min-w-[180px] rounded border border-secondary-200 py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">Vehicle No</th>
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Total PNR</th>
                  <th className="px-4 py-3">Link sent</th>
                  <th className="px-4 py-3">Service status</th>
                  <th className="px-4 py-3 text-right">Link Not sent</th>
                </tr>
              </thead>
              <tbody>
                {services.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40"
                  >
                    <td className="px-4 py-3.5">
                      <span className="inline-block rounded border border-secondary-200 bg-secondary-50 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                        {row.vehicleNo}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-ink">
                        {row.time} {row.route}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">{row.routeCode}</p>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-ink">{row.totalPnr}</td>
                    <td className="px-4 py-3.5 text-ink">{row.linkSent}</td>
                    <td className="px-4 py-3.5 text-ink">{row.serviceStatus}</td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setViewRow(row)}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        View({row.totalPnr})
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

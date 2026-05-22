import { ChevronDown, Crosshair, Download, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import GpsDonutCard from '../components/tracking/GpsDonutCard.tsx'
import GpsStatusHistoryModal from '../components/tracking/GpsStatusHistoryModal.tsx'
import FilterDropdown from '../components/ui/FilterDropdown.tsx'
import {
  GPS_ACTIVE_CHART,
  GPS_FILTER_DESTINATIONS,
  GPS_FILTER_SOURCES,
  GPS_INACTIVE_BREAKDOWN,
  GPS_STATUS_FILTERS,
  GPS_SUMMARY_PERIODS,
  GPS_TODAY_SERVICES,
  type GpsServiceRow,
} from '../data/gpsIconsMock.ts'

export default function GpsIconsPage() {
  const [period, setPeriod] = useState<string>(GPS_SUMMARY_PERIODS[0])
  const [periodOpen, setPeriodOpen] = useState(false)
  const [source, setSource] = useState<string>(GPS_FILTER_SOURCES[0])
  const [destination, setDestination] = useState<string>(GPS_FILTER_DESTINATIONS[0])
  const [gpsStatus, setGpsStatus] = useState<string>(GPS_STATUS_FILTERS[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [historyRow, setHistoryRow] = useState<GpsServiceRow | null>(null)

  const services = useMemo(() => {
    let list = [...GPS_TODAY_SERVICES]
    const q = searchQuery.trim().toLowerCase()

    if (q) {
      list = list.filter(
        (row) =>
          row.vehicleNo.toLowerCase().includes(q) ||
          row.route.toLowerCase().includes(q) ||
          row.deviceId.toLowerCase().includes(q),
      )
    }
    if (gpsStatus === 'Active') {
      list = list.filter((row) => row.gpsStatus === 'Active')
    } else if (gpsStatus === 'Inactive') {
      list = list.filter((row) => row.gpsStatus === 'Inactive')
    }

    return list
  }, [searchQuery, gpsStatus])

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <GpsStatusHistoryModal row={historyRow} onClose={() => setHistoryRow(null)} />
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
          <Crosshair className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">GPS Icons</h1>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-ink">Summary</span>
            <div className="relative">
              <button
                type="button"
                onClick={() => setPeriodOpen((o) => !o)}
                className="flex items-center gap-1 rounded border border-secondary-200 bg-surface px-3 py-1.5 text-sm font-medium text-ink"
              >
                {period}
                <ChevronDown className="h-4 w-4 text-ink-muted" />
              </button>
              {periodOpen && (
                <>
                  <button
                    type="button"
                    className="fixed inset-0 z-10"
                    aria-label="Close"
                    onClick={() => setPeriodOpen(false)}
                  />
                  <ul className="absolute left-0 z-20 mt-1 min-w-[120px] rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                    {GPS_SUMMARY_PERIODS.map((opt) => (
                      <li key={opt}>
                        <button
                          type="button"
                          onClick={() => {
                            setPeriod(opt)
                            setPeriodOpen(false)
                          }}
                          className={`w-full px-3 py-2 text-left text-sm hover:bg-surface-muted ${
                            period === opt ? 'font-semibold text-primary' : 'text-ink'
                          }`}
                        >
                          {opt}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <Download className="h-4 w-4" />
            Last 30 days report
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <GpsDonutCard title="Active Vs Inactive GPS Icon" data={GPS_ACTIVE_CHART} />
          <GpsDonutCard
            title="Inactive GPS Icon"
            data={GPS_INACTIVE_BREAKDOWN}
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
                options={[...GPS_FILTER_SOURCES]}
                onChange={setSource}
                valueOnly
              />
              <FilterDropdown
                prefixLabel="Destination"
                value={destination}
                options={[...GPS_FILTER_DESTINATIONS]}
                onChange={setDestination}
                valueOnly
              />
              <FilterDropdown
                prefixLabel="GPS"
                value={gpsStatus}
                options={[...GPS_STATUS_FILTERS]}
                onChange={setGpsStatus}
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
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">Vehicle No</th>
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Device ID</th>
                  <th className="px-4 py-3">GPS Status</th>
                  <th className="px-4 py-3">GPS Active</th>
                  <th className="px-4 py-3 text-right">History</th>
                </tr>
              </thead>
              <tbody>
                {services.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40"
                  >
                    <td className="px-4 py-3.5 text-ink">{row.vehicleNo}</td>
                    <td className="px-4 py-3.5">
                      <span className="font-medium text-ink">{row.time}</span>{' '}
                      <span className="text-ink">{row.route}</span>
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.deviceId}</td>
                    <td className="px-4 py-3.5">
                      <span className="inline-block rounded-full bg-success-light px-2.5 py-0.5 text-xs font-semibold text-success">
                        {row.gpsStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-ink">{row.gpsActivePct}</td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setHistoryRow(row)}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        View History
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

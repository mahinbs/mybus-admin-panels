import { BusFront, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import ServiceRunningToggle from '../components/vehicle-assignment/ServiceRunningToggle.tsx'
import AssignVehicleModal from '../components/vehicle-assignment/AssignVehicleModal.tsx'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import FilterDropdown from '../components/ui/FilterDropdown.tsx'
import {
  VA_HUB_FILTERS,
  VA_PAGE_SIZE_OPTIONS,
  VA_SERVICE_FILTERS,
  VA_VEHICLE_STATUS,
  VEHICLE_ASSIGNMENT_ROWS,
  type VehicleAssignmentForm,
  type VehicleAssignmentRow,
} from '../data/vehicleAssignmentMock.ts'

function AssignmentCell({ value }: { value: string | null }) {
  if (!value) {
    return <span className="font-medium text-danger">Not assigned</span>
  }
  return <span className="text-ink">{value}</span>
}

export default function VehicleAssignmentPage() {
  const [rows, setRows] = useState<VehicleAssignmentRow[]>(VEHICLE_ASSIGNMENT_ROWS)
  const [assignRow, setAssignRow] = useState<VehicleAssignmentRow | null>(null)
  const [serviceFilter, setServiceFilter] = useState<string>(VA_SERVICE_FILTERS[0])
  const [hubFilter, setHubFilter] = useState<string>(VA_HUB_FILTERS[0])
  const [vehicleStatus, setVehicleStatus] = useState<string>(VA_VEHICLE_STATUS[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)

  const filtered = useMemo(() => {
    let list = [...rows]
    const q = searchQuery.trim().toLowerCase()

    if (serviceFilter !== 'All services') {
      list = list.filter((r) => r.route === serviceFilter)
    }
    if (hubFilter !== 'All hub') {
      list = list.filter((r) => r.hub === hubFilter)
    }
    if (vehicleStatus === 'Assigned') {
      list = list.filter((r) => r.vehicleNo !== null)
    } else if (vehicleStatus === 'Not assigned') {
      list = list.filter((r) => r.vehicleNo === null)
    }
    if (q) {
      list = list.filter(
        (r) =>
          (r.vehicleNo?.toLowerCase().includes(q) ?? false) ||
          (r.driver1?.toLowerCase().includes(q) ?? false) ||
          (r.driver2?.toLowerCase().includes(q) ?? false),
      )
    }

    return list
  }, [rows, serviceFilter, hubFilter, vehicleStatus, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)
  const rangeStart = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1
  const rangeEnd = Math.min(safePage * pageSize, filtered.length)

  const setServiceRunning = (id: string, running: boolean) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, serviceRunning: running } : r)))
  }

  const handleAssignSave = (rowId: string, data: VehicleAssignmentForm) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? {
              ...row,
              vehicleNo: data.vehicleNo,
              driver1: data.driver1Name,
              driver2: data.driver2Name || null,
            }
          : row,
      ),
    )
  }

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <AssignVehicleModal
        row={assignRow}
        onClose={() => setAssignRow(null)}
        onSave={handleAssignSave}
      />

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex items-center gap-2">
          <BusFront className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Vehicle &amp; driver assignment</h1>
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="flex flex-wrap items-center gap-2 border-b border-secondary-200 px-4 py-3">
            <FilterDropdown
              prefixLabel=""
              value={serviceFilter}
              options={[...VA_SERVICE_FILTERS]}
              onChange={(v) => {
                setServiceFilter(v)
                setPage(1)
              }}
              valueOnly
            />
            <FilterDropdown
              prefixLabel=""
              value={hubFilter}
              options={[...VA_HUB_FILTERS]}
              onChange={(v) => {
                setHubFilter(v)
                setPage(1)
              }}
              valueOnly
            />
            <FilterDropdown
              prefixLabel="Vehicle Status"
              value={vehicleStatus}
              options={[...VA_VEHICLE_STATUS]}
              onChange={(v) => {
                setVehicleStatus(v)
                setPage(1)
              }}
            />
            <div className="relative ml-auto min-w-[220px] flex-1 sm:max-w-[280px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPage(1)
                }}
                placeholder="Search vehicle no./driver name"
                className="h-9 w-full rounded border border-secondary-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Vehicle no.</th>
                  <th className="px-4 py-3">Driver 1</th>
                  <th className="px-4 py-3">Driver 2</th>
                  <th className="px-4 py-3">Departure</th>
                  <th className="px-4 py-3">Service running (Yes/No)</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-ink-muted">
                      No services match your filters.
                    </td>
                  </tr>
                ) : (
                  pageRows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40"
                    >
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-ink">
                          {row.time}, {row.route}
                        </p>
                        <p className="text-xs text-ink-muted">{row.serviceId}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <AssignmentCell value={row.vehicleNo} />
                      </td>
                      <td className="px-4 py-3.5">
                        <AssignmentCell value={row.driver1} />
                      </td>
                      <td className="px-4 py-3.5">
                        <AssignmentCell value={row.driver2} />
                      </td>
                      <td className="px-4 py-3.5 text-ink">{row.departureIn}</td>
                      <td className="px-4 py-3.5">
                        <ServiceRunningToggle
                          checked={row.serviceRunning}
                          onChange={(running) => setServiceRunning(row.id, running)}
                        />
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setAssignRow(row)}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Assign
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-secondary-200 px-4 py-3 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <span>Items per page:</span>
              <select
                value={String(pageSize)}
                onChange={(e) => {
                  setPageSize(Number(e.target.value))
                  setPage(1)
                }}
                className="rounded border border-secondary-200 bg-surface px-2 py-1 text-xs text-ink"
              >
                {VA_PAGE_SIZE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <span>
              {rangeStart}-{rangeEnd} of {filtered.length} items
            </span>
            <div className="flex items-center gap-2">
              <span>
                {safePage} of {totalPages} pages
              </span>
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}
                className="rounded border border-secondary-200 p-1 disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}
                className="rounded border border-secondary-200 p-1 disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

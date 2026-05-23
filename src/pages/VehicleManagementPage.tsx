import { Bus, ChevronLeft, ChevronRight, Plus, Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import VehicleImageUploadModal from '../components/vehicle-management/VehicleImageUploadModal.tsx'
import EditGpsModal from '../components/vehicle-management/EditGpsModal.tsx'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import FilterDropdown from '../components/ui/FilterDropdown.tsx'
import {
  VM_EXPIRY_FILTERS,
  VM_GPS_STATUS_FILTERS,
  VM_PAGE_SIZE_OPTIONS,
  VM_VENDOR_FILTERS,
  VM_VEHICLE_STATUS_FILTERS,
  VEHICLE_MGMT_ROWS,
  type VehicleGpsForm,
  type VehicleMgmtRow,
} from '../data/vehicleManagementMock.ts'

export default function VehicleManagementPage() {
  const [rows, setRows] = useState<VehicleMgmtRow[]>(VEHICLE_MGMT_ROWS)
  const [expiryFilter, setExpiryFilter] = useState<string>(VM_EXPIRY_FILTERS[0])
  const [vendorFilter, setVendorFilter] = useState<string>(VM_VENDOR_FILTERS[0])
  const [gpsStatusFilter, setGpsStatusFilter] = useState<string>(VM_GPS_STATUS_FILTERS[0])
  const [vehicleStatusFilter, setVehicleStatusFilter] = useState<string>(
    VM_VEHICLE_STATUS_FILTERS[0],
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [imageUploadVehicle, setImageUploadVehicle] = useState<VehicleMgmtRow | null>(null)
  const [editGpsVehicle, setEditGpsVehicle] = useState<VehicleMgmtRow | null>(null)

  const filtered = useMemo(() => {
    let list = [...rows]
    const q = searchQuery.trim().toLowerCase()

    if (expiryFilter === 'Expired') {
      list = list.filter((r) => r.expiryStatus === 'expired')
    } else if (expiryFilter === 'Expiring soon') {
      list = list.filter((r) => r.expiryStatus === 'expiring')
    } else if (expiryFilter === 'Valid') {
      list = list.filter((r) => r.expiryStatus === 'valid')
    }

    if (vendorFilter !== 'All') {
      list = list.filter((r) => r.gpsVendor === vendorFilter)
    }
    if (gpsStatusFilter !== 'All') {
      list = list.filter((r) => r.gpsStatus === gpsStatusFilter)
    }
    if (vehicleStatusFilter !== 'All') {
      list = list.filter((r) => r.vehicleStatus === vehicleStatusFilter)
    }
    if (q) {
      list = list.filter(
        (r) =>
          r.registrationNo.toLowerCase().includes(q) ||
          r.gpsVendor.toLowerCase().includes(q) ||
          r.gpsId.toLowerCase().includes(q),
      )
    }

    return list
  }, [rows, expiryFilter, vendorFilter, gpsStatusFilter, vehicleStatusFilter, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)
  const rangeStart = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1
  const rangeEnd = Math.min(safePage * pageSize, filtered.length)

  const handleGpsSave = (vehicleId: string, data: VehicleGpsForm) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === vehicleId
          ? {
              ...row,
              gpsId: data.gpsDeviceId,
              gpsVendor: data.gpsVendor,
              gpsStatus: data.hasGpsDevice ? 'Active' : 'Inactive',
            }
          : row,
      ),
    )
  }

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <VehicleImageUploadModal
        vehicle={imageUploadVehicle}
        onClose={() => setImageUploadVehicle(null)}
      />

      <EditGpsModal
        vehicle={editGpsVehicle}
        onClose={() => setEditGpsVehicle(null)}
        onSave={handleGpsSave}
      />

      <AgreementBanner />

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Bus className="h-5 w-5 text-primary" strokeWidth={2} />
            <h1 className="text-xl font-bold text-ink">Vehicle Management</h1>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Add Vehicle
          </button>
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="flex flex-wrap items-center gap-2 border-b border-secondary-200 px-4 py-3">
            <h2 className="mr-2 text-sm font-bold text-ink">
              Vehicles ({filtered.length} results)
            </h2>
            <FilterDropdown
              prefixLabel="Expiry status"
              value={expiryFilter}
              options={[...VM_EXPIRY_FILTERS]}
              onChange={(v) => {
                setExpiryFilter(v)
                setPage(1)
              }}
            />
            <FilterDropdown
              prefixLabel="Vendor"
              value={vendorFilter}
              options={[...VM_VENDOR_FILTERS]}
              onChange={(v) => {
                setVendorFilter(v)
                setPage(1)
              }}
            />
            <FilterDropdown
              prefixLabel="GPS status"
              value={gpsStatusFilter}
              options={[...VM_GPS_STATUS_FILTERS]}
              onChange={(v) => {
                setGpsStatusFilter(v)
                setPage(1)
              }}
            />
            <FilterDropdown
              prefixLabel="Vehicle status"
              value={vehicleStatusFilter}
              options={[...VM_VEHICLE_STATUS_FILTERS]}
              onChange={(v) => {
                setVehicleStatusFilter(v)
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
                placeholder="Search vehicle no/GPS vendor"
                className="h-9 w-full rounded border border-secondary-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">Vehicle registration no.</th>
                  <th className="px-4 py-3">Vehicle fitness</th>
                  <th className="px-4 py-3">Insurance</th>
                  <th className="px-4 py-3">Last assigned</th>
                  <th className="px-4 py-3">GPS Details</th>
                  <th className="px-4 py-3">Vehicle status</th>
                  <th className="px-4 py-3">GPS status</th>
                  <th className="px-4 py-3">Vehicle image</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-10 text-center text-ink-muted">
                      No vehicles match your filters.
                    </td>
                  </tr>
                ) : (
                  pageRows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40"
                    >
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-ink">{row.registrationNo}</p>
                        <p className="text-xs text-ink-muted">{row.secondaryId}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-xs text-ink-muted">Valid till</p>
                        <p className="text-ink">{row.fitnessValidTill}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-xs text-ink-muted">Valid till</p>
                        <p className="text-ink">{row.insuranceValidTill}</p>
                      </td>
                      <td className="px-4 py-3.5 text-ink">{row.lastAssigned}</td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-ink">{row.gpsId}</p>
                        <p className="text-xs text-ink-muted">{row.gpsVendor}</p>
                        <p className="text-xs text-ink-muted">Last sync: {row.gpsLastSync}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            row.vehicleStatus === 'Assigned'
                              ? 'bg-success-light text-success'
                              : 'bg-secondary-100 text-ink-muted'
                          }`}
                        >
                          {row.vehicleStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setEditGpsVehicle(row)}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Edit GPS
                        </button>
                        <p
                          className={`mt-0.5 text-xs font-semibold ${
                            row.gpsStatus === 'Active' ? 'text-success' : 'text-ink-muted'
                          }`}
                        >
                          {row.gpsStatus}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setImageUploadVehicle(row)}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Add images
                        </button>
                        <p className="text-xs text-ink-muted">
                          {row.imageCount} vehicle image{row.imageCount === 1 ? '' : 's'}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <button
                          type="button"
                          className="rounded p-1 text-ink-muted transition hover:bg-danger-light hover:text-danger"
                          aria-label={`Delete ${row.registrationNo}`}
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={2} />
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
                {VM_PAGE_SIZE_OPTIONS.map((opt) => (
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

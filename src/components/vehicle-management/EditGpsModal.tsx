import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  VM_GPS_VENDORS,
  type VehicleGpsForm,
  type VehicleMgmtRow,
} from '../../data/vehicleManagementMock.ts'

type EditGpsModalProps = {
  vehicle: VehicleMgmtRow | null
  onClose: () => void
  onSave: (vehicleId: string, data: VehicleGpsForm) => void
}

const INPUT_CLASS =
  'mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary'

export default function EditGpsModal({ vehicle, onClose, onSave }: EditGpsModalProps) {
  const [hasGpsDevice, setHasGpsDevice] = useState(false)
  const [gpsVendor, setGpsVendor] = useState<string>(VM_GPS_VENDORS[0])
  const [gpsDeviceId, setGpsDeviceId] = useState('')

  useEffect(() => {
    if (!vehicle) return

    setHasGpsDevice(Boolean(vehicle.gpsId))
    setGpsVendor(vehicle.gpsVendor || VM_GPS_VENDORS[0])
    setGpsDeviceId(vehicle.gpsId || vehicle.registrationNo)
  }, [vehicle])

  useEffect(() => {
    if (!vehicle) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [vehicle, onClose])

  if (!vehicle) return null

  const canSave = hasGpsDevice && gpsDeviceId.trim().length > 0

  const handleSave = () => {
    if (!canSave) return
    onSave(vehicle.id, {
      hasGpsDevice,
      gpsVendor,
      gpsDeviceId: gpsDeviceId.trim(),
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-gps-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[95vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-lg">
        <div className="flex shrink-0 items-start justify-between gap-3 bg-secondary-800 px-4 py-3 text-ink-inverse">
          <h2 id="edit-gps-title" className="pr-2 text-sm font-bold sm:text-base">
            Edit GPS ({vehicle.registrationNo})
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded p-0.5 transition hover:bg-white/15"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
          <label className="inline-flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={hasGpsDevice}
              onChange={(e) => setHasGpsDevice(e.target.checked)}
              className="h-4 w-4 rounded border-secondary-300 text-primary focus:ring-primary"
            />
            Yes, I have a GPS device
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-ink-muted">GPS vendor</span>
            <select
              value={gpsVendor}
              onChange={(e) => setGpsVendor(e.target.value)}
              disabled={!hasGpsDevice}
              className={`${INPUT_CLASS} disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-muted`}
            >
              {VM_GPS_VENDORS.map((vendor) => (
                <option key={vendor} value={vendor}>
                  Vendor : {vendor}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-ink-muted">
              GPS device ID <span className="text-danger">*</span>
            </span>
            <input
              type="text"
              value={gpsDeviceId}
              onChange={(e) => setGpsDeviceId(e.target.value)}
              disabled={!hasGpsDevice}
              className={`${INPUT_CLASS} disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-muted`}
            />
          </label>
        </div>

        <div className="flex shrink-0 flex-col gap-3 border-t border-secondary-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs text-ink-muted">
            <span className="text-danger">*</span> Mandatory field.
          </p>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-md border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary-50 sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!canSave}
              onClick={handleSave}
              className="w-full rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted sm:w-auto"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { ChevronDown, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  VA_VEHICLE_OPTIONS,
  type VehicleAssignmentForm,
  type VehicleAssignmentRow,
} from '../../data/vehicleAssignmentMock.ts'

type AssignVehicleModalProps = {
  row: VehicleAssignmentRow | null
  onClose: () => void
  onSave: (rowId: string, data: VehicleAssignmentForm) => void
}

const INPUT_CLASS =
  'mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary'

const RUNNING_DAY_OPTIONS = ['Today', 'Tomorrow', 'May 24, 2026', 'May 25, 2026'] as const

export default function AssignVehicleModal({ row, onClose, onSave }: AssignVehicleModalProps) {
  const [vehicleNo, setVehicleNo] = useState('')
  const [vehicleOpen, setVehicleOpen] = useState(false)
  const [driver1Name, setDriver1Name] = useState('')
  const [driver1Contact, setDriver1Contact] = useState('')
  const [driver2Name, setDriver2Name] = useState('')
  const [driver2Contact, setDriver2Contact] = useState('')
  const [croContact, setCroContact] = useState('')
  const [lockCombination, setLockCombination] = useState(false)
  const [serviceRunningDay, setServiceRunningDay] = useState<string>('Today')

  useEffect(() => {
    if (!row) return

    setVehicleNo(row.vehicleNo ?? '')
    setDriver1Name(row.driver1 ?? '')
    setDriver1Contact('')
    setDriver2Name(row.driver2 ?? '')
    setDriver2Contact('')
    setCroContact('')
    setLockCombination(false)
    setServiceRunningDay('Today')
    setVehicleOpen(false)
  }, [row])

  useEffect(() => {
    if (!row) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [row, onClose])

  const filteredVehicles = useMemo(() => {
    const query = vehicleNo.trim().toLowerCase()
    if (!query) return [...VA_VEHICLE_OPTIONS]
    return VA_VEHICLE_OPTIONS.filter((option) => option.toLowerCase().includes(query))
  }, [vehicleNo])

  const canSave =
    vehicleNo.trim().length > 0 &&
    driver1Name.trim().length > 0 &&
    driver1Contact.trim().length >= 10

  if (!row) return null

  const handleSave = () => {
    if (!canSave) return
    onSave(row.id, {
      vehicleNo: vehicleNo.trim(),
      driver1Name: driver1Name.trim(),
      driver1Contact: driver1Contact.trim(),
      driver2Name: driver2Name.trim(),
      driver2Contact: driver2Contact.trim(),
      croContact: croContact.trim(),
      lockCombination,
      serviceRunningDay,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assign-vehicle-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-[#eef0f3] shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-lg">
        <div className="flex shrink-0 items-start justify-between gap-3 bg-secondary-800 px-4 py-3 text-ink-inverse">
          <h2 id="assign-vehicle-title" className="pr-2 text-sm font-bold sm:text-base">
            {row.time}, {row.route}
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

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
          <section className="rounded-lg border border-secondary-200 bg-surface p-4 sm:p-5">
            <h3 className="text-sm font-bold text-ink">Assign vehicle</h3>
            <label className="relative mt-4 block">
              <span className="text-xs font-semibold text-ink-muted">
                Vehicle number <span className="text-danger">*</span>
              </span>
              <div className="relative mt-1">
                <input
                  type="text"
                  value={vehicleNo}
                  onChange={(e) => setVehicleNo(e.target.value)}
                  onFocus={() => setVehicleOpen(true)}
                  placeholder="Select or enter here"
                  className={INPUT_CLASS}
                />
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              </div>
              {vehicleOpen && (
                <>
                  <button
                    type="button"
                    className="fixed inset-0 z-10"
                    aria-label="Close vehicle list"
                    onClick={() => setVehicleOpen(false)}
                  />
                  <ul className="absolute left-0 right-0 z-20 mt-1 max-h-40 overflow-y-auto rounded-md border border-secondary-200 bg-surface py-1 shadow-soft">
                    {filteredVehicles.length === 0 ? (
                      <li className="px-3 py-2 text-sm text-ink-muted">No vehicles found</li>
                    ) : (
                      filteredVehicles.map((option) => (
                        <li key={option}>
                          <button
                            type="button"
                            onClick={() => {
                              setVehicleNo(option)
                              setVehicleOpen(false)
                            }}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-surface-muted"
                          >
                            {option}
                          </button>
                        </li>
                      ))
                    )}
                  </ul>
                </>
              )}
            </label>
          </section>

          <section className="rounded-lg border border-secondary-200 bg-surface p-4 sm:p-5">
            <h3 className="text-sm font-bold text-ink">Add driver &amp; staff details</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-ink-muted">
                  Driver 1 Name <span className="text-danger">*</span>
                </span>
                <input
                  type="text"
                  value={driver1Name}
                  onChange={(e) => setDriver1Name(e.target.value)}
                  placeholder="Enter name here"
                  className={INPUT_CLASS}
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-ink-muted">
                  Contact number <span className="text-danger">*</span>
                </span>
                <div className="relative mt-1">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={driver1Contact}
                    onChange={(e) => setDriver1Contact(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder=""
                    className={`${INPUT_CLASS} pl-11`}
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-ink-muted">Driver 2 Name</span>
                <input
                  type="text"
                  value={driver2Name}
                  onChange={(e) => setDriver2Name(e.target.value)}
                  placeholder="Enter name here"
                  className={INPUT_CLASS}
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-ink-muted">Contact number</span>
                <div className="relative mt-1">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={driver2Contact}
                    onChange={(e) => setDriver2Contact(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className={`${INPUT_CLASS} pl-11`}
                  />
                </div>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-ink-muted">CRO Contact number</span>
                <input
                  type="tel"
                  value={croContact}
                  onChange={(e) => setCroContact(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter contact number here"
                  className={INPUT_CLASS}
                />
              </label>
            </div>
          </section>

          <section className="rounded-lg border border-secondary-200 bg-surface p-4 sm:p-5">
            <h3 className="text-sm font-bold text-ink">Select service running days</h3>
            <label className="mt-4 inline-flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={lockCombination}
                onChange={(e) => {
                  setLockCombination(e.target.checked)
                  if (!e.target.checked) setServiceRunningDay('Today')
                }}
                className="h-4 w-4 rounded border-secondary-300 text-primary focus:ring-primary"
              />
              Lock combination
            </label>
            <label className="mt-4 block">
              <span className="text-xs font-semibold text-ink-muted">Service running days</span>
              {lockCombination ? (
                <select
                  value={serviceRunningDay}
                  onChange={(e) => setServiceRunningDay(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {RUNNING_DAY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input type="text" readOnly value="Today" className={`${INPUT_CLASS} bg-surface-muted`} />
              )}
              {!lockCombination && (
                <p className="mt-2 text-xs font-medium text-warning">
                  Check the &apos;Lock combination&apos; above to change the date.
                </p>
              )}
            </label>
          </section>
        </div>

        <div className="flex shrink-0 flex-col gap-3 border-t border-secondary-200 bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
              Save &amp; update
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

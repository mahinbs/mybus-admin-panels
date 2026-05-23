import {
  ChevronDown,
  ChevronUp,
  Info,
  Star,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { SERVICES } from '../../data/dashboardMock.ts'

type Service = (typeof SERVICES)[number]

type CreateMyDealModalProps = {
  service: Service | null
  onClose: () => void
}

type AccordionSection = 'offer' | 'pricing' | 'services'

const START_OPTIONS = ['6 Hr', '8 Hr', '10 Hr', '12 Hr', '24 Hr']
const OFFER_OPTIONS = ['10%', '12%', '15%', '18%', '20%']
const ACTIVE_DAY_OPTIONS = ['All Days', 'Weekdays', 'Weekends', 'Custom']
const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const DATE_INPUT_CLASS =
  'relative w-full cursor-pointer rounded-md border border-secondary-200 bg-surface px-3 py-2 pr-10 text-sm text-ink [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0'

function openDatePicker(input: HTMLInputElement) {
  try {
    if ('showPicker' in input && typeof input.showPicker === 'function') {
      input.showPicker()
      return
    }
  } catch {
    // Ignore browsers that block showPicker outside a user gesture.
  }
  input.focus()
}

function DateField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-ink-muted">{label}</span>
      <div className="relative mt-1">
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onClick={(e) => openDatePicker(e.currentTarget)}
          className={DATE_INPUT_CLASS}
        />
        {/* <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" /> */}
      </div>
    </label>
  )
}

function AccordionToggle({
  expanded,
  onClick,
}: {
  expanded: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
    >
      Edit
      {expanded ? (
        <ChevronUp className="h-4 w-4" strokeWidth={2.5} />
      ) : (
        <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
      )}
    </button>
  )
}

export default function CreateMyDealModal({ service, onClose }: CreateMyDealModalProps) {
  const [expanded, setExpanded] = useState<AccordionSection>('offer')
  const [startHours, setStartHours] = useState('10 Hr')
  const [occupancyThreshold, setOccupancyThreshold] = useState('85')
  const [stopOccupancy, setStopOccupancy] = useState('100')
  const [offerPercent, setOfferPercent] = useState('15%')
  const [minSeatPrice, setMinSeatPrice] = useState('300')
  const [startDate, setStartDate] = useState('2026-05-23')
  const [endDate, setEndDate] = useState('2026-05-29')
  const [exclusionDate, setExclusionDate] = useState('')
  const [activeDays, setActiveDays] = useState('All Days')
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([])

  const relatedServices = useMemo(() => {
    if (!service) return []
    const [source] = service.route.split(' - ')
    return [
      {
        id: service.id,
        label: `M ${service.time.replace('18 - ', '')} ${service.route}`,
        checked: true,
      },
      {
        id: `${service.id}-alt-1`,
        label: `V 07:45 PM ${source}-Narrawada`,
        checked: false,
      },
      {
        id: `${service.id}-alt-2`,
        label: `V 07:45 PM ${source}-Rayachoti`,
        checked: false,
      },
      {
        id: `${service.id}-alt-3`,
        label: `V 07:45 PM ${source}-Khajipeta`,
        checked: false,
      },
    ]
  }, [service])

  useEffect(() => {
    if (!service) return
    setExpanded('offer')
    setStartHours('10 Hr')
    setOccupancyThreshold('85')
    setStopOccupancy('100')
    setOfferPercent('15%')
    setMinSeatPrice('300')
    setStartDate('2026-05-23')
    setEndDate('2026-05-29')
    setExclusionDate('')
    setActiveDays('All Days')
    setSelectedServiceIds([service.id])
  }, [service])

  useEffect(() => {
    if (!service) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [service, onClose])

  if (!service) return null

  const toggleSection = (section: AccordionSection) => {
    setExpanded(section)
  }

  const toggleService = (id: string) => {
    setSelectedServiceIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const selectedServices = relatedServices.filter((item) =>
    selectedServiceIds.includes(item.id),
  )

  const offerSummary = `${offerPercent} Off`
  const offerDescription = `Start the offer ${startHours.toLowerCase()} before departure if occupancy is under ${occupancyThreshold}%, and stop it at ${stopOccupancy}%`
  const pricingSummary = `Min seat price: ₹${minSeatPrice}`
  const dateSummary = `${formatDate(new Date(startDate))} - ${formatDate(new Date(endDate))}`
  const serviceSummary = `${service.time.replace('18 - ', '')}, ${service.route} ${service.busType} (2+1)`

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-my-deal-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-lg">
        <div className="flex items-center justify-between bg-secondary-800 px-4 py-3 text-ink-inverse">
          <h2 id="create-my-deal-title" className="text-base font-bold sm:text-lg">
            Create MY Deal
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-0.5 transition hover:bg-white/15"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5">
          <p className="text-sm text-ink">Fill additional details to create campaign</p>
        </div>

        <div className="overflow-y-auto">
          <div className="border-b border-secondary-200 px-4 py-4">
            <p className="text-xs text-ink-muted">Selected service</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-sm font-bold text-ink sm:text-base">
                {service.time.replace('18 - ', '')}, {service.route}
              </p>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-semibold text-warning">{service.rating}</span>
              </div>
            </div>
          </div>

          {/* Offer configuration */}
          <div className="border-b border-secondary-200 px-4 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-success sm:text-base">
                  {offerSummary}{' '}
                  <span className="font-semibold">Boost your SRP rank by 30%</span>
                </p>
                <p className="mt-1 text-xs text-ink-muted sm:text-sm">{offerDescription}</p>
              </div>
              <AccordionToggle
                expanded={expanded === 'offer'}
                onClick={() => toggleSection('offer')}
              />
            </div>

            {expanded === 'offer' && (
              <div className="mt-4 rounded-lg border border-secondary-200 bg-surface-muted/40 p-3 sm:p-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-muted">Start</span>
                    <select
                      value={startHours}
                      onChange={(e) => setStartHours(e.target.value)}
                      className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                    >
                      {START_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <span className="mt-1 block text-[11px] text-ink-muted">Before departure</span>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-ink-muted">
                      Occupancy is less than
                    </span>
                    <div className="relative mt-1">
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={occupancyThreshold}
                        onChange={(e) => setOccupancyThreshold(e.target.value)}
                        className="w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 pr-8 text-sm text-ink"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted">
                        %
                      </span>
                    </div>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-ink-muted">
                      Stops offer when occupancy reaches
                    </span>
                    <div className="relative mt-1">
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={stopOccupancy}
                        onChange={(e) => setStopOccupancy(e.target.value)}
                        className="w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 pr-8 text-sm text-ink"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted">
                        %
                      </span>
                    </div>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-ink-muted">Offer</span>
                    <div className="mt-1 flex items-center gap-2">
                      <select
                        value={offerPercent}
                        onChange={(e) => setOfferPercent(e.target.value)}
                        className="w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                      >
                        {OFFER_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <span className="rounded bg-warning-light px-2 py-1 text-[10px] font-bold text-warning">
                        OFF
                      </span>
                    </div>
                    <span className="mt-1 block text-xs font-semibold text-success">
                      Boost your SRP rank by 30%
                    </span>
                  </label>
                </div>

                <div className="mt-4 flex gap-2 rounded-md border border-warning/30 bg-warning-light px-3 py-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                  <p className="text-xs text-ink sm:text-sm">
                    Note: Offers may apply even if occupancy exceeds the defined percentage in some
                    cases.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Pricing & dates */}
          <div className="border-b border-secondary-200 px-4 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1 text-xs text-ink sm:text-sm">
                <span className="font-medium">{pricingSummary}</span>
                <span className="mx-2 hidden text-ink-muted sm:inline">|</span>
                <span className="mt-1 block sm:mt-0 sm:inline">{dateSummary}</span>
                <span className="mx-2 hidden text-ink-muted sm:inline">|</span>
                <span className="mt-1 block sm:mt-0 sm:inline">
                  Active days: {activeDays}
                </span>
              </div>
              <AccordionToggle
                expanded={expanded === 'pricing'}
                onClick={() => toggleSection('pricing')}
              />
            </div>

            {expanded === 'pricing' && (
              <div className="mt-4 space-y-4">
                <p className="rounded-md bg-surface-muted px-3 py-2 text-xs text-ink sm:text-sm">
                  Start the offer <strong>{startHours.toLowerCase()}</strong> before departure if
                  occupancy is under <strong>{occupancyThreshold}%</strong>, and stop it at{' '}
                  <strong>{stopOccupancy}%</strong>
                </p>

                <div>
                  <h3 className="text-sm font-bold text-ink">Set minimum seat price &amp; validity</h3>

                  <label className="mt-4 block max-w-xs">
                    <span className="text-xs font-semibold text-ink-muted">Minimum seat price</span>
                    <div className="relative mt-1">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted">
                        ₹
                      </span>
                      <input
                        type="number"
                        min={101}
                        max={2000}
                        value={minSeatPrice}
                        onChange={(e) => setMinSeatPrice(e.target.value)}
                        className="w-full rounded-md border border-secondary-200 bg-surface py-2 pl-7 pr-3 text-sm text-ink"
                      />
                    </div>
                    <span className="mt-1 block text-xs text-ink-muted">Range ₹101 - ₹2000</span>
                  </label>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <DateField
                      label="Start date"
                      value={startDate}
                      onChange={setStartDate}
                    />
                    <DateField label="End date" value={endDate} onChange={setEndDate} />
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-semibold text-ink-muted">Active day</span>
                      <select
                        value={activeDays}
                        onChange={(e) => setActiveDays(e.target.value)}
                        className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                      >
                        {ACTIVE_DAY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {WEEK_DAYS.map((day, index) => (
                          <span
                            key={`${day}-${index}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-success text-[11px] font-bold text-ink-inverse"
                          >
                            {day}
                          </span>
                        ))}
                      </div>
                    </label>

                    <DateField
                      label="Exclusion dates"
                      value={exclusionDate}
                      onChange={setExclusionDate}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Service selection */}
          <div className="px-4 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                {expanded !== 'services' ? (
                  <p className="text-xs text-ink sm:text-sm">{serviceSummary}</p>
                ) : (
                  <h3 className="text-sm font-bold text-ink">Select services</h3>
                )}
              </div>
              <AccordionToggle
                expanded={expanded === 'services'}
                onClick={() => toggleSection('services')}
              />
            </div>

            {expanded === 'services' && (
              <div className="mt-4 grid grid-cols-1 gap-0 overflow-hidden rounded-lg border border-secondary-200 lg:grid-cols-2">
                <div className="border-b border-secondary-200 lg:border-b-0 lg:border-r">
                  <div className="border-b border-secondary-200 bg-surface-muted px-3 py-2 text-xs font-semibold text-ink-muted">
                    Select S-D or services
                  </div>
                  <div className="max-h-56 overflow-y-auto p-3">
                    <label className="flex items-start gap-2 rounded-md bg-primary-50 px-2 py-2">
                      <input
                        type="checkbox"
                        checked={selectedServiceIds.length > 0}
                        onChange={() =>
                          setSelectedServiceIds(
                            selectedServiceIds.length > 0
                              ? []
                              : relatedServices.map((item) => item.id),
                          )
                        }
                        className="mt-0.5 h-4 w-4 rounded border-secondary-300 text-primary"
                      />
                      <span className="text-sm font-semibold text-ink">
                        S-D {service.route}{' '}
                        <span className="font-normal text-ink-muted">(Select services below) ▾</span>
                      </span>
                    </label>

                    <label className="mt-2 flex items-center gap-2 px-2 py-1.5">
                      <input
                        type="checkbox"
                        checked={selectedServiceIds.length === relatedServices.length}
                        onChange={() =>
                          setSelectedServiceIds(
                            selectedServiceIds.length === relatedServices.length
                              ? []
                              : relatedServices.map((item) => item.id),
                          )
                        }
                        className="h-4 w-4 rounded border-secondary-300 text-primary"
                      />
                      <span className="text-sm text-ink">Select all</span>
                    </label>

                    <ul className="mt-1 space-y-1 pl-6">
                      {relatedServices.map((item) => (
                        <li key={item.id}>
                          <label className="flex items-center gap-2 rounded px-2 py-1.5 hover:bg-surface-muted">
                            <input
                              type="checkbox"
                              checked={selectedServiceIds.includes(item.id)}
                              onChange={() => toggleService(item.id)}
                              className="h-4 w-4 rounded border-secondary-300 text-primary"
                            />
                            <span className="text-sm text-ink">{item.label}</span>
                            {item.id === service.id && (
                              <ChevronUp className="ml-auto h-4 w-4 text-ink-muted" />
                            )}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <div className="border-b border-secondary-200 bg-surface-muted px-3 py-2 text-xs font-semibold text-ink-muted">
                    Selected services or S-D
                  </div>
                  <div className="max-h-56 overflow-y-auto p-3">
                    <p className="text-sm font-semibold text-warning">S D {service.route}</p>
                    <ul className="mt-2 space-y-2">
                      {selectedServices.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-md border border-secondary-100 bg-surface-muted/60 px-2 py-1.5"
                        >
                          <span className="text-sm text-ink">{item.label}</span>
                          <button
                            type="button"
                            onClick={() => toggleService(item.id)}
                            className="rounded p-0.5 text-ink-muted hover:bg-surface hover:text-ink"
                            aria-label={`Remove ${item.label}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                      {selectedServices.length === 0 && (
                        <li className="text-sm text-ink-muted">No services selected</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-secondary-200 px-4 py-3 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-md px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary-50 sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto"
          >
            Proceed
          </button>
        </div>
      </div>
    </div>
  )
}

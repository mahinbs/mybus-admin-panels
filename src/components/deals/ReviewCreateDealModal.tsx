import {
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Gem,
  Info,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { RecommendedDeal } from '../../data/myDealsMock.ts'

type ReviewCreateDealModalProps = {
  deal: RecommendedDeal | null
  onClose: () => void
}

type AccordionSection = 'offer' | 'pricing' | 'services'

const START_OPTIONS = ['6 Hr', '8 Hr', '10 Hr', '12 Hr', '24 Hr']
const OFFER_OPTIONS = ['10%', '12%', '15%', '18%', '20%']
const ACTIVE_DAY_OPTIONS = ['All Days', 'Weekdays', 'Weekends', 'Custom']
const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const
const FEATURE_TAGS = ['Rank Boost', 'Intelligent Recommendation', 'Better Visibility'] as const

const DATE_INPUT_CLASS =
  'relative w-full cursor-pointer rounded-md border border-secondary-200 bg-surface px-3 py-2 pr-10 text-sm text-ink [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0'

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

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

function normalizeStartHours(value: string) {
  const match = value.match(/(\d+)/)
  if (!match) return '6 Hr'
  return `${match[1]} Hr`
}

function normalizePercent(value: string) {
  return value.replace('%', '')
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
      className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-md px-2 text-sm font-semibold text-primary hover:bg-primary-50 hover:underline sm:min-h-0 sm:px-0 sm:hover:bg-transparent"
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

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 text-sm">
      <span className="text-ink-muted">{label}</span>
      <span className="text-right font-medium text-ink">{value}</span>
    </div>
  )
}

export default function ReviewCreateDealModal({ deal, onClose }: ReviewCreateDealModalProps) {
  const [expanded, setExpanded] = useState<AccordionSection>('offer')
  const [startHours, setStartHours] = useState('6 Hr')
  const [occupancyThreshold, setOccupancyThreshold] = useState('83')
  const [stopOccupancy, setStopOccupancy] = useState('95')
  const [offerPercent, setOfferPercent] = useState('10%')
  const [minSeatPrice, setMinSeatPrice] = useState('300')
  const [startDate, setStartDate] = useState('2026-05-23')
  const [endDate, setEndDate] = useState('2026-06-21')
  const [exclusionDate, setExclusionDate] = useState('')
  const [activeDays, setActiveDays] = useState('All Days')
  const [serviceTab, setServiceTab] = useState<'all' | 'specific'>('specific')
  const [includeMode, setIncludeMode] = useState<'search' | 'list'>('search')
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([])

  const [sourceCity, destinationCity] = useMemo(() => {
    if (!deal) return ['', '']
    const parts = deal.route.split(' - ')
    return [parts[0] ?? '', parts[1] ?? '']
  }, [deal])

  const relatedServices = useMemo(() => {
    if (!deal) return []
    return [
      {
        id: deal.id,
        label: `M ${deal.time} ${deal.route.replace(' - ', '-')}`,
      },
    ]
  }, [deal])

  useEffect(() => {
    if (!deal) return
    setExpanded('offer')
    setStartHours(normalizeStartHours(deal.offerStarts))
    setOccupancyThreshold(normalizePercent(deal.occupancyLessThan))
    setStopOccupancy('95')
    setOfferPercent(deal.discount)
    setMinSeatPrice('300')
    setStartDate('2026-05-23')
    setEndDate('2026-06-21')
    setExclusionDate('')
    setActiveDays('All Days')
    setServiceTab('specific')
    setIncludeMode('search')
    setSelectedServiceIds([deal.id])
  }, [deal])

  useEffect(() => {
    if (!deal) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [deal, onClose])

  if (!deal) return null

  const toggleService = (id: string) => {
    setSelectedServiceIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const selectedServices = relatedServices.filter((item) =>
    selectedServiceIds.includes(item.id),
  )

  const rankBoostLabel = deal.rankBoost.replace(/^Up to /i, 'Boost up to ')
  const offerDescription = `Start the offer ${startHours.toLowerCase()} before departure if occupancy is under ${occupancyThreshold}%, and stop it at ${stopOccupancy}%`
  const pricingSummary = `Min seat price: ₹${minSeatPrice}`
  const dateSummary = `${formatDate(new Date(startDate))} - ${formatDate(new Date(endDate))}`
  const serviceSummary = `${deal.time}, ${deal.route} ${deal.busType}`

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-create-deal-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[100dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[92vh] sm:rounded-lg">
        <div className="shrink-0 flex items-start justify-between gap-3 bg-secondary-800 px-3 py-3 text-ink-inverse sm:px-4">
          <h2
            id="review-create-deal-title"
            className="min-w-0 flex-1 pr-1 text-xs font-bold leading-snug sm:pr-2 sm:text-sm md:text-base"
          >
            <span className="sm:hidden">Create MY Deal</span>
            <span className="hidden sm:inline">
              Create last-minute recommended MY Deal for {deal.time}, {deal.route}
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-ink-inverse/80 sm:hidden">
              {deal.time}, {deal.route}
            </span>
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

        <div className="shrink-0 flex flex-col gap-2 border-b border-warning/30 bg-warning-light px-3 py-2.5 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2 sm:px-4 sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-bold text-danger">
            <span className="rounded bg-danger px-1.5 py-0.5 text-[10px] text-ink-inverse">
              MY
            </span>
            Deals 2.0
          </span>
          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-2">
            {FEATURE_TAGS.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 text-ink">
                <Gem className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2} />
                <span className="leading-snug">{tag}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="flex flex-col lg:min-h-0 lg:flex-row">
            <div className="min-w-0 flex-1 lg:overflow-y-auto">
            <div className="border-b border-secondary-200 bg-surface-muted px-3 py-2.5 sm:px-4">
              <p className="text-sm text-ink">Fill addition details to create campaign</p>
            </div>

            <div className="border-b border-secondary-200 px-3 py-4 sm:px-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink sm:text-base">
                    Set conditions &amp; offer
                  </p>
                  {expanded !== 'offer' && (
                    <>
                      <p className="mt-1 text-sm font-bold text-success">
                        {offerPercent} Off <span className="font-semibold">{rankBoostLabel}</span>
                      </p>
                      <p className="mt-1 text-xs text-ink-muted sm:text-sm">{offerDescription}</p>
                    </>
                  )}
                </div>
                <AccordionToggle
                  expanded={expanded === 'offer'}
                  onClick={() => setExpanded('offer')}
                />
              </div>

              {expanded === 'offer' && (
                <div className="mt-4 rounded-lg border border-secondary-200 bg-surface-muted/40 p-3 sm:p-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                        {rankBoostLabel}
                      </span>
                    </label>
                  </div>

                  <div className="mt-4 flex gap-2 rounded-md border border-warning/30 bg-warning-light px-3 py-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                    <p className="text-xs text-ink sm:text-sm">
                      Note: Offers may apply even if occupancy exceeds the defined percentage in
                      some cases.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-b border-secondary-200 px-3 py-4 sm:px-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1 text-xs text-ink sm:text-sm">
                  <span className="font-medium">{pricingSummary}</span>
                  <span className="mx-2 hidden text-ink-muted sm:inline">|</span>
                  <span className="mt-1 block sm:mt-0 sm:inline">{dateSummary}</span>
                  <span className="mx-2 hidden text-ink-muted sm:inline">|</span>
                  <span className="mt-1 block sm:mt-0 sm:inline">Active days: {activeDays}</span>
                </div>
                <AccordionToggle
                  expanded={expanded === 'pricing'}
                  onClick={() => setExpanded('pricing')}
                />
              </div>

              {expanded === 'pricing' && (
                <div className="mt-4 space-y-4">
                  <h3 className="text-sm font-bold text-ink">Set minimum seat price &amp; validity</h3>

                  <label className="block w-full sm:max-w-xs">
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

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <DateField label="Start date" value={startDate} onChange={setStartDate} />
                    <DateField label="End date" value={endDate} onChange={setEndDate} />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              )}
            </div>

            <div className="px-3 py-4 sm:px-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  {expanded !== 'services' ? (
                    <p className="break-words text-xs text-ink sm:text-sm">{serviceSummary}</p>
                  ) : (
                    <h3 className="text-sm font-bold text-ink">Select services</h3>
                  )}
                </div>
                <AccordionToggle
                  expanded={expanded === 'services'}
                  onClick={() => setExpanded('services')}
                />
              </div>

              {expanded === 'services' && (
                <div className="mt-4 space-y-4">
                  <div className="flex gap-2 overflow-x-auto border-b border-secondary-200 pb-2 text-sm font-semibold">
                    <button
                      type="button"
                      onClick={() => setServiceTab('all')}
                      className={`shrink-0 pb-1 ${
                        serviceTab === 'all'
                          ? 'border-b-2 border-primary text-primary'
                          : 'text-ink-muted'
                      }`}
                    >
                      All Services
                    </button>
                    <button
                      type="button"
                      onClick={() => setServiceTab('specific')}
                      className={`shrink-0 pb-1 ${
                        serviceTab === 'specific'
                          ? 'border-b-2 border-primary text-primary'
                          : 'text-ink-muted'
                      }`}
                    >
                      Specific Services
                    </button>
                  </div>

                  {serviceTab === 'specific' && (
                    <>
                      <p className="rounded-md bg-success-light px-3 py-2 text-xs text-success sm:text-sm">
                        To create MY Deal for specific services search S-D
                      </p>

                      <div className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-4">
                        <label className="inline-flex min-h-10 items-center gap-2">
                          <input
                            type="radio"
                            name="include-mode"
                            checked={includeMode === 'search'}
                            onChange={() => setIncludeMode('search')}
                            className="text-primary"
                          />
                          Include by S-D search
                        </label>
                        <label className="inline-flex min-h-10 items-center gap-2">
                          <input
                            type="radio"
                            name="include-mode"
                            checked={includeMode === 'list'}
                            onChange={() => setIncludeMode('list')}
                            className="text-primary"
                          />
                          Include by list
                        </label>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                          <label className="block">
                            <span className="text-xs font-semibold text-ink-muted">Source</span>
                            <input
                              type="text"
                              readOnly
                              value={sourceCity}
                              className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                            />
                          </label>
                          <ArrowLeftRight className="mx-auto h-5 w-5 rotate-90 text-ink-muted sm:rotate-0" />
                          <label className="block">
                            <span className="text-xs font-semibold text-ink-muted">Destination</span>
                            <input
                              type="text"
                              readOnly
                              value={destinationCity}
                              className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                            />
                          </label>
                        </div>
                        <button
                          type="button"
                          className="w-full rounded-md bg-secondary-200 px-4 py-2.5 text-sm font-semibold text-ink-muted sm:w-auto sm:py-2"
                        >
                          Add
                        </button>
                      </div>
                    </>
                  )}

                  <div className="grid grid-cols-1 gap-0 overflow-hidden rounded-lg border border-secondary-200 lg:grid-cols-2">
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
                          <span className="min-w-0 text-sm font-semibold text-ink">
                            S-D {deal.route}{' '}
                            <span className="font-normal text-ink-muted">
                              (Select services below) ▾
                            </span>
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
                                <span className="min-w-0 flex-1 break-words text-sm text-ink">{item.label}</span>
                                <ChevronUp className="ml-auto h-4 w-4 text-ink-muted" />
                              </label>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between border-b border-secondary-200 bg-surface-muted px-3 py-2">
                        <span className="text-xs font-semibold text-ink-muted">
                          Selected services or S-D
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedServiceIds([])}
                          className="text-xs font-semibold text-danger hover:underline"
                        >
                          Remove all
                        </button>
                      </div>
                      <div className="max-h-56 overflow-y-auto p-3">
                        <p className="text-sm font-semibold text-warning">S-D {deal.route}</p>
                        <ul className="mt-2 space-y-2">
                          {selectedServices.map((item) => (
                            <li
                              key={item.id}
                              className="flex items-center justify-between gap-2 rounded-md border border-secondary-100 bg-surface-muted/60 px-2 py-1.5"
                            >
                              <span className="min-w-0 flex-1 break-words text-sm text-ink">{item.label}</span>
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
                </div>
              )}
            </div>
          </div>

          <aside className="border-t border-secondary-200 bg-surface-muted px-3 py-4 sm:px-4 lg:sticky lg:top-0 lg:w-80 lg:shrink-0 lg:self-start lg:border-l lg:border-t-0 lg:px-4">
            <h3 className="text-sm font-bold text-ink">Summary</h3>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-ink-muted">Offer</p>
                <span className="mt-1 inline-block rounded bg-warning-light px-2 py-1 text-xs font-bold text-warning">
                  {offerPercent} OFF
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold text-ink-muted">Condition</p>
                <p className="mt-1 text-sm leading-relaxed text-ink">
                  Start the offer <strong>{startHours.toLowerCase()}</strong> before departure if
                  occupancy is under <strong>{occupancyThreshold}%</strong>, and stop it at{' '}
                  <strong>{stopOccupancy}%</strong>
                </p>
              </div>
              <div className="space-y-2">
                <SummaryRow label="Min seat price" value={`₹${minSeatPrice}`} />
                <SummaryRow label="Campaign start date" value={formatDate(new Date(startDate))} />
                <SummaryRow label="Campaign end date" value={formatDate(new Date(endDate))} />
                <SummaryRow label="Active day" value={activeDays} />
                <SummaryRow
                  label="Selected services"
                  value={String(selectedServices.length)}
                />
              </div>
              <div className="border-t border-secondary-200 pt-3">
                <p className="text-sm font-medium text-ink">
                  {deal.time} {deal.route.replace(' - ', '-')}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{deal.busType}</p>
              </div>
            </div>
          </aside>
          </div>
        </div>

        <div className="shrink-0 flex flex-col-reverse gap-2 border-t border-secondary-200 bg-surface px-3 py-3 sm:flex-row sm:justify-end sm:gap-3 sm:px-4">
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

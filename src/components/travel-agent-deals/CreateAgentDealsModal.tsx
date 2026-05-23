import { ChevronLeft, Percent, Pencil, Snowflake, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { AgentCampaignType, AgentDeal } from '../../data/travelAgentDealsMock.ts'
import {
  AGENT_CAMPAIGN_TYPES,
  createAgentDealId,
  formatAgentDealDate,
  isSeatSellerProgramActive,
  TA_ACTIVE_DAY_OPTIONS,
  TA_BUS_TYPES,
  TA_DESTINATION_OPTIONS,
  TA_OFFER_PERCENT_OPTIONS,
  TA_SERVICE_OPTIONS,
  TA_SOURCE_OPTIONS,
  TA_START_HOUR_OPTIONS,
  TA_WEEK_DAYS,
} from '../../data/travelAgentDealsMock.ts'

type CreateAgentDealsModalProps = {
  open: boolean
  onClose: () => void
  onCreate: (deal: AgentDeal) => void
}

type WizardStep = 1 | 2 | 3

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

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 text-sm">
      <span className="text-ink-muted">{label}</span>
      <span className="max-w-[58%] text-right font-medium text-ink">{value}</span>
    </div>
  )
}

function CampaignTypeIcon({ type }: { type: AgentCampaignType }) {
  const base = 'flex h-16 w-16 items-center justify-center rounded-full'
  switch (type) {
    case 'offer-price':
      return (
        <div className={`${base} bg-secondary-100 text-ink-muted`}>
          <Percent className="h-7 w-7" strokeWidth={1.75} />
        </div>
      )
    case 'last-minute':
      return (
        <div className={`${base} bg-warning-light text-warning`}>
          <span className="text-center text-[9px] font-bold leading-tight">
            LAST
            <br />
            MINUTE
            <br />
            DEAL
          </span>
        </div>
      )
    case 'bulk':
      return (
        <div className={`${base} bg-secondary-100 text-ink-muted`}>
          <Snowflake className="h-7 w-7" strokeWidth={1.75} />
        </div>
      )
    case 'customized':
      return (
        <div className={`${base} bg-[#FFF0E6] text-[#E07A3A]`}>
          <Pencil className="h-7 w-7" strokeWidth={1.75} />
        </div>
      )
    default:
      return null
  }
}

export default function CreateAgentDealsModal({
  open,
  onClose,
  onCreate,
}: CreateAgentDealsModalProps) {
  const seatSellerActive = isSeatSellerProgramActive()
  const [step, setStep] = useState<WizardStep>(1)
  const [campaignType, setCampaignType] = useState<AgentCampaignType | null>(null)

  const [campaignName, setCampaignName] = useState('')
  const [offerType, setOfferType] = useState<'percent' | 'flat'>('percent')
  const [offerValue, setOfferValue] = useState('10%')
  const [startHours, setStartHours] = useState('4 Hr')
  const [occupancyThreshold, setOccupancyThreshold] = useState('90')
  const [startDate, setStartDate] = useState('2026-05-23')
  const [endDate, setEndDate] = useState('2027-05-23')
  const [activeDays, setActiveDays] = useState('All days')
  const [source, setSource] = useState<string>(TA_SOURCE_OPTIONS[0])
  const [destination, setDestination] = useState<string>(TA_DESTINATION_OPTIONS[0])
  const [busTypes, setBusTypes] = useState<string[]>([...TA_BUS_TYPES])
  const [services, setServices] = useState<string>(TA_SERVICE_OPTIONS[0])
  const [agents, setAgents] = useState<'all' | 'custom'>('all')

  const resetForm = () => {
    setStep(1)
    setCampaignType(null)
    setCampaignName('')
    setOfferType('percent')
    setOfferValue('10%')
    setStartHours('4 Hr')
    setOccupancyThreshold('90')
    setStartDate('2026-05-23')
    setEndDate('2027-05-23')
    setActiveDays('All days')
    setSource(TA_SOURCE_OPTIONS[0])
    setDestination(TA_DESTINATION_OPTIONS[0])
    setBusTypes([...TA_BUS_TYPES])
    setServices(TA_SERVICE_OPTIONS[0])
    setAgents('all')
  }

  useEffect(() => {
    if (!open) resetForm()
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const campaignLabel = useMemo(() => {
    return AGENT_CAMPAIGN_TYPES.find((item) => item.id === campaignType)?.title ?? ''
  }, [campaignType])

  const discountSummary = useMemo(() => {
    if (offerType === 'flat') return `₹${offerValue.replace('%', '')} off`
    return `${offerValue.replace('%', '')}% off`
  }, [offerType, offerValue])

  const conditionSummary =
    campaignType === 'last-minute'
      ? `Start offer ${startHours.toLowerCase()} before departure & when occupancy is less than ${occupancyThreshold}%`
      : undefined

  const busTypeSummary = busTypes.join(', ') || '—'

  const canContinueStep2 = campaignName.trim().length > 0
  const canCreate =
    step === 3 &&
    campaignName.trim().length > 0 &&
    busTypes.length > 0 &&
    campaignType !== null

  if (!open) return null

  const handleClose = () => {
    onClose()
  }

  const handleSelectCampaign = (type: AgentCampaignType) => {
    const config = AGENT_CAMPAIGN_TYPES.find((item) => item.id === type)
    if (!config) return
    if (config.disabledWhenSeatSeller && seatSellerActive) return
    setCampaignType(type)
    setStep(2)
  }

  const handleBack = () => {
    if (step === 2) {
      setStep(1)
      setCampaignType(null)
      return
    }
    if (step === 3) setStep(2)
  }

  const handleCreate = () => {
    if (!canCreate || !campaignType) return

    const deal: AgentDeal = {
      id: createAgentDealId(),
      tab: 'ongoing',
      name: campaignName.trim(),
      campaignId: `TA-${Date.now().toString().slice(-6)}`,
      offerDetail: `${campaignName.trim()} - ${discountSummary}`,
      duration: campaignType === 'last-minute' ? 'Last-minute' : 'Customized',
      dateRange: `${formatAgentDealDate(startDate)} - ${formatAgentDealDate(endDate)}`,
      route:
        source === 'All sources' && destination === 'All destinations'
          ? 'All routes'
          : `${source} → ${destination}`,
      services: services === 'All services' ? 'All services' : 'Selected services',
      status: 'Active',
      dealType: offerType === 'percent' ? 'Percentage off' : 'Flat discount',
    }

    onCreate(deal)
    handleClose()
  }

  const headerTitle =
    step === 1 ? 'Create agent deals' : `Create agent deals: ${campaignLabel}`

  const noteText =
    campaignType === 'customized'
      ? 'Note: 3.9% + GST will be charged on the net price after Offer Deals'
      : 'Note: 30.0% of extra GDS commn Or 3% flat whichever is lower will be retained.'

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-agent-deals-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={handleClose}
      />

      <div className="relative flex max-h-[100dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[92vh] sm:rounded-lg">
        <div className="flex shrink-0 items-center gap-2 bg-secondary-800 px-3 py-3 text-ink-inverse sm:px-4">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="rounded-full border border-white/20 p-1 transition hover:bg-white/10"
              aria-label="Go back"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
          )}
          <h2
            id="create-agent-deals-title"
            className="min-w-0 flex-1 text-sm font-bold sm:text-base"
          >
            {headerTitle}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="shrink-0 rounded p-0.5 transition hover:bg-white/15"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {step === 1 && (
            <div className="px-4 py-6 sm:px-8 sm:py-8">
              <h3 className="text-center text-lg font-bold text-ink">Choose a Campaign Type</h3>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {AGENT_CAMPAIGN_TYPES.map((campaign) => {
                  const disabled = campaign.disabledWhenSeatSeller && seatSellerActive
                  return (
                    <article
                      key={campaign.id}
                      className={`relative flex flex-col overflow-hidden rounded-xl border bg-surface ${
                        disabled
                          ? 'border-secondary-200 opacity-90'
                          : 'border-secondary-200 shadow-soft'
                      }`}
                    >
                      {disabled && (
                        <div className="bg-success px-3 py-1.5 text-center text-[11px] font-semibold text-ink-inverse">
                          Unavailable while SeatSeller Travel Agents is active
                        </div>
                      )}
                      <div className="flex flex-1 flex-col items-center px-4 py-6 text-center">
                        <CampaignTypeIcon type={campaign.id} />
                        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                          {campaign.description}
                        </p>
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => handleSelectCampaign(campaign.id)}
                          className="mt-5 w-full max-w-[200px] rounded-md px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted enabled:bg-primary enabled:text-ink-inverse enabled:hover:bg-primary-dark"
                        >
                          Create campaign
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          )}

          {(step === 2 || step === 3) && (
            <div className="flex flex-col lg:min-h-0 lg:flex-row">
              <div className="min-w-0 flex-1 lg:overflow-y-auto">
                <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5">
                  <p className="text-sm text-ink">
                    {step === 2
                      ? 'Fill details to create campaign'
                      : 'Select bus type, source, destination & service'}
                  </p>
                </div>

                {step === 2 && (
                  <div className="border-b border-secondary-200 px-4 py-5">
                    <h3 className="text-sm font-bold text-ink sm:text-base">
                      Enter campaign name, offer type &amp; validity
                    </h3>
                    <div className="mt-4 space-y-4">
                      <label className="block">
                        <span className="text-xs font-semibold text-ink-muted">
                          Campaign name *
                        </span>
                        <input
                          type="text"
                          value={campaignName}
                          onChange={(e) => setCampaignName(e.target.value)}
                          className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                      </label>

                      {campaignType === 'customized' && (
                        <div>
                          <span className="text-xs font-semibold text-ink-muted">Offer type</span>
                          <div className="mt-2 flex flex-wrap gap-4 text-sm">
                            <label className="inline-flex items-center gap-2">
                              <input
                                type="radio"
                                name="offer-type"
                                checked={offerType === 'percent'}
                                onChange={() => setOfferType('percent')}
                                className="text-primary"
                              />
                              Percent
                            </label>
                            <label className="inline-flex items-center gap-2">
                              <input
                                type="radio"
                                name="offer-type"
                                checked={offerType === 'flat'}
                                onChange={() => setOfferType('flat')}
                                className="text-primary"
                              />
                              Flat
                            </label>
                          </div>
                        </div>
                      )}

                      <label className="block w-full sm:max-w-xs">
                        <span className="text-xs font-semibold text-ink-muted">Offer value</span>
                        <select
                          value={offerValue}
                          onChange={(e) => setOfferValue(e.target.value)}
                          className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                        >
                          {TA_OFFER_PERCENT_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <span className="mt-1 block text-xs text-ink-muted">Range 5% - 50%</span>
                      </label>

                      {campaignType === 'last-minute' && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <label className="block">
                            <span className="text-xs font-semibold text-ink-muted">Start</span>
                            <select
                              value={startHours}
                              onChange={(e) => setStartHours(e.target.value)}
                              className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                            >
                              {TA_START_HOUR_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                            <span className="mt-1 block text-[11px] text-ink-muted">
                              Before departure
                            </span>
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
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="text-xs font-semibold text-ink-muted">Start date</span>
                          <div className="relative mt-1">
                            <input
                              type="date"
                              value={startDate}
                              onChange={(e) => setStartDate(e.target.value)}
                              onClick={(e) => openDatePicker(e.currentTarget)}
                              className={DATE_INPUT_CLASS}
                            />
                          </div>
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-ink-muted">End date</span>
                          <div className="relative mt-1">
                            <input
                              type="date"
                              value={endDate}
                              onChange={(e) => setEndDate(e.target.value)}
                              onClick={(e) => openDatePicker(e.currentTarget)}
                              className={DATE_INPUT_CLASS}
                            />
                          </div>
                          <span className="mt-1 block text-xs text-ink-muted">
                            Maximum 1 year from start date
                          </span>
                        </label>
                      </div>

                      <label className="block w-full sm:max-w-xs">
                        <span className="text-xs font-semibold text-ink-muted">Active day</span>
                        <select
                          value={activeDays}
                          onChange={(e) => setActiveDays(e.target.value)}
                          className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                        >
                          {TA_ACTIVE_DAY_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {TA_WEEK_DAYS.map((day, index) => (
                            <span
                              key={`${day}-${index}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-success text-[11px] font-bold text-ink-inverse"
                            >
                              {day}
                            </span>
                          ))}
                        </div>
                      </label>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <button
                        type="button"
                        disabled={!canContinueStep2}
                        onClick={() => setStep(3)}
                        className="w-full rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted sm:w-auto"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-0 px-4 py-5">
                    <div className="rounded-lg border border-secondary-200 bg-surface-muted/40 px-3 py-3 text-sm">
                      <p className="font-bold text-ink">
                        {campaignName.trim() || 'Campaign'} - {discountSummary} (
                        {formatAgentDealDate(startDate)} - {formatAgentDealDate(endDate)})
                      </p>
                      {conditionSummary && (
                        <p className="mt-1 text-xs text-ink-muted">{conditionSummary}</p>
                      )}
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-xs font-semibold text-ink-muted">Source</span>
                        <select
                          value={source}
                          onChange={(e) => setSource(e.target.value)}
                          className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                        >
                          {TA_SOURCE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <span className="text-xs font-semibold text-ink-muted">Destination</span>
                        <select
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                          className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                        >
                          {TA_DESTINATION_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="mt-5">
                      <span className="text-xs font-semibold text-ink-muted">Bus type</span>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {TA_BUS_TYPES.map((type) => (
                          <label
                            key={type}
                            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-secondary-100 px-3 py-2 text-sm"
                          >
                            <input
                              type="checkbox"
                              checked={busTypes.includes(type)}
                              onChange={() =>
                                setBusTypes((current) =>
                                  current.includes(type)
                                    ? current.filter((item) => item !== type)
                                    : [...current, type],
                                )
                              }
                              className="h-4 w-4 rounded border-secondary-300 text-primary"
                            />
                            {type}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label className="block">
                        <span className="text-xs font-semibold text-ink-muted">Services</span>
                        <select
                          value={services}
                          onChange={(e) => setServices(e.target.value)}
                          className="mt-1 w-full rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
                        >
                          {TA_SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                      {services === 'Select services' && (
                        <p className="mt-2 rounded-md border border-secondary-100 bg-surface-muted px-3 py-4 text-sm text-ink-muted">
                          No services selected yet. Use route filters to add services.
                        </p>
                      )}
                    </div>

                    <div className="mt-5">
                      <span className="text-sm font-bold text-ink">Agents</span>
                      <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-6">
                        <label className="inline-flex items-center gap-2 text-sm">
                          <input
                            type="radio"
                            name="agents"
                            checked={agents === 'all'}
                            onChange={() => setAgents('all')}
                            className="text-primary"
                          />
                          All agents
                        </label>
                        <label className="inline-flex items-center gap-2 text-sm">
                          <input
                            type="radio"
                            name="agents"
                            checked={agents === 'custom'}
                            onChange={() => setAgents('custom')}
                            className="text-primary"
                          />
                          Custom agents
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <aside className="border-t border-secondary-200 bg-surface-muted px-4 py-5 lg:w-80 lg:shrink-0 lg:border-l lg:border-t-0">
                <h3 className="text-sm font-bold text-ink">Summary</h3>
                <div className="mt-4 space-y-3">
                  <SummaryRow label="Campaign name" value={campaignName.trim() || '—'} />
                  <SummaryRow label="Discount" value={discountSummary} />
                  {conditionSummary && (
                    <SummaryRow label="Condition" value={conditionSummary} />
                  )}
                  <SummaryRow label="Start date" value={formatAgentDealDate(startDate)} />
                  <SummaryRow label="End date" value={formatAgentDealDate(endDate)} />
                  <SummaryRow
                    label="Active day"
                    value={`${activeDays} (Sunday, Monday, Tuesday, ...)`}
                  />
                  {step === 3 && (
                    <>
                      <SummaryRow label="Bus type" value={busTypeSummary} />
                      <SummaryRow label="Source" value={source} />
                      <SummaryRow label="Destination" value={destination} />
                      <SummaryRow label="Services" value={services} />
                      <SummaryRow
                        label="Available for"
                        value={agents === 'all' ? 'All agents' : 'Custom agents'}
                      />
                    </>
                  )}
                </div>
                <div className="mt-4 rounded-md border border-warning/30 bg-warning-light px-3 py-2.5 text-xs leading-relaxed text-ink">
                  {noteText}
                </div>
              </aside>
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-secondary-200 bg-surface px-4 py-3 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={handleClose}
            className="w-full rounded-md border border-primary px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary-50 sm:w-auto"
          >
            Cancel
          </button>
          {step === 3 && (
            <button
              type="button"
              disabled={!canCreate}
              onClick={handleCreate}
              className="w-full rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted sm:w-auto"
            >
              Create
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

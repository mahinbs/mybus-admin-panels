export const TA_DEAL_TABS = [
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'completed', label: 'Completed' },
] as const

export type TaDealTabId = (typeof TA_DEAL_TABS)[number]['id']

export const TA_DEAL_TIMEFRAMES = ['Last 30 days', 'Last 7 days', 'Last 90 days'] as const

export const TA_DEAL_TYPE_FILTERS = ['All', 'Percentage off', 'Flat discount', 'Cashback'] as const

export const TA_SUMMARY_METRICS = [
  { id: 'created', label: 'Deals created', value: '0' },
  { id: 'deal-seats', label: 'Deal seats sold', value: '0' },
  { id: 'total-seats', label: 'Total seats sold', value: '36' },
  { id: 'spend', label: 'Deal spend', value: '0' },
  { id: 'revenue', label: 'Deal revenue earned', value: '0' },
] as const

export const ONGOING_DEAL_COLUMNS = [
  'Offer details',
  'Duration',
  'Route',
  'Services',
  'Status',
] as const

export const COMPLETED_DEAL_COLUMNS = [
  'Offer details',
  'Duration',
  'Spend',
  'Revenue',
  'Route & Services',
  'Status',
] as const

export type AgentDeal = {
  id: string
  tab: TaDealTabId
  name: string
  campaignId: string
  offerDetail: string
  duration: string
  dateRange: string
  route: string
  services: string
  spend?: string
  revenue?: string
  status: 'Active' | 'Inactive' | 'Completed'
  dealType: string
}

/** Empty for now — UI shows empty state per reference screenshots */
export const AGENT_DEALS: AgentDeal[] = []

export type AgentCampaignType = 'offer-price' | 'last-minute' | 'bulk' | 'customized'

export const AGENT_CAMPAIGN_TYPES = [
  {
    id: 'offer-price' as const,
    title: 'Offer Price',
    description:
      'Boost your earnings with the offer price deals. Give only 3.9% to Seat Seller, and remaining entire deal to agents, ensuring high bookings.',
    disabledWhenSeatSeller: true,
  },
  {
    id: 'last-minute' as const,
    title: 'Last-Minute Deal',
    description:
      'This offer will help you increase Last minute occupancy via travel agents, on low demand days for any given service of choice.',
    disabledWhenSeatSeller: false,
  },
  {
    id: 'bulk' as const,
    title: 'Bulk Deal',
    description:
      'Bulk Deals will activate only when 2 or more seats are selected in a transaction. A bulk deal of 15% will be applicable on all 2 seats.',
    disabledWhenSeatSeller: true,
  },
  {
    id: 'customized' as const,
    title: 'Customized Deal',
    description:
      'Create regular deals with an option to choose specific routes for the offer, choose specific routes for the offer.',
    disabledWhenSeatSeller: false,
  },
] as const

export const TA_BUS_TYPES = [
  'A/C sleeper',
  'Non A/C sleeper',
  'A/C seater',
  'Non A/C seater',
] as const

export const TA_SOURCE_OPTIONS = ['All sources', 'Hyderabad', 'Bangalore', 'Chennai', 'Nellore'] as const
export const TA_DESTINATION_OPTIONS = [
  'All destinations',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kadapa',
] as const
export const TA_SERVICE_OPTIONS = ['All services', 'Select services'] as const
export const TA_OFFER_PERCENT_OPTIONS = ['5%', '10%', '15%', '20%', '25%', '30%', '40%', '50%'] as const
export const TA_START_HOUR_OPTIONS = ['2 Hr', '4 Hr', '6 Hr', '8 Hr'] as const
export const TA_ACTIVE_DAY_OPTIONS = ['All days', 'Weekdays', 'Weekends'] as const
export const TA_WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const

const SEATSELLER_STORAGE_KEY = 'mybus-seatseller-enabled'

export function isSeatSellerProgramActive(): boolean {
  if (typeof window === 'undefined') return true
  const value = window.sessionStorage.getItem(SEATSELLER_STORAGE_KEY)
  if (value === null) return true
  return value === 'true'
}

export function setSeatSellerProgramActive(active: boolean) {
  if (typeof window === 'undefined') return
  window.sessionStorage.setItem(SEATSELLER_STORAGE_KEY, active ? 'true' : 'false')
}

export function createAgentDealId() {
  return `ta-deal-${Date.now()}`
}

export function formatAgentDealDate(value: string) {
  if (!value) return '—'
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

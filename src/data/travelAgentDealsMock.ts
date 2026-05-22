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

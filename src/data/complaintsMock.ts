export const COMPLAINTS_TABS = [
  { id: 'today', label: "Today's Summary" },
  { id: 'dashboard', label: 'Dashboard', badge: 'New' as const },
] as const

export type ComplaintsTabId = (typeof COMPLAINTS_TABS)[number]['id']

export const OPEN_CASES_STATS = {
  total: 0,
  over24h: 0,
  openPercent: 0,
  footer:
    'You have 0% cases open. Closing cases on time results in higher CSAT.',
}

export const RESOLUTION_TIME_STATS = {
  yourTime: '10h',
  idealTime: '< 24h',
  footer:
    'Good resolution time. Please ensure the cases are closed on time to avoid customer escalations.',
}

export const RESPONSE_STATS = {
  responded: 0,
  notResponded: 17,
  responseRate: 0,
  footer:
    'Poor response! Your response rate is 0% vs Top operators who have > 60% response rate.',
}

export const CASES_AGREED_LEGEND = [
  { id: 'agreed', label: 'Cases agreed', color: 'bg-success' },
  { id: 'disagreed', label: 'Cases disagreed', color: 'bg-danger' },
] as const

export const CASES_AGREED_FOOTER =
  'If you accept more, your customer satisfaction will increase by 10%'

export const FREQUENT_ISSUE_TYPES = [
  { id: 'amenities', label: 'Missing Amenities', percent: 35.3 },
  { id: 'quality', label: 'Poor quality bus', percent: 17.6 },
  { id: 'boarding', label: 'Boarding point changed', percent: 11.8 },
  { id: 'delay', label: 'Bus delayed', percent: 11.8 },
  { id: 'staff', label: 'Staff behaviour', percent: 5.9 },
  { id: 'refund', label: 'Refund pending', percent: 5.9 },
] as const

export const CASE_STATUS_FILTERS = ['Open', 'Closed', 'Instant resolution'] as const

export type CaseStatusFilter = (typeof CASE_STATUS_FILTERS)[number]

export type ComplaintsChartPoint = {
  month: string
  yours: number
  benchmark: number
}

export const COMPLAINTS_MONTHS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'] as const

export const TXN_COMPLAINTS_CHART: ComplaintsChartPoint[] = [
  { month: 'Nov', yours: 0.61, benchmark: 0.15 },
  { month: 'Dec', yours: 0.41, benchmark: 0.15 },
  { month: 'Jan', yours: 1.11, benchmark: 0.15 },
  { month: 'Feb', yours: 0.18, benchmark: 0.15 },
  { month: 'Mar', yours: 0.72, benchmark: 0.15 },
  { month: 'Apr', yours: 0.25, benchmark: 0.15 },
]

export const AVG_TAT_CHART: ComplaintsChartPoint[] = COMPLAINTS_MONTHS.map((month) => ({
  month,
  yours: 48,
  benchmark: 24,
}))

export const CSAT_CHART: ComplaintsChartPoint[] = [
  { month: 'Nov', yours: 100, benchmark: 90 },
  { month: 'Dec', yours: 100, benchmark: 90 },
  { month: 'Jan', yours: 33, benchmark: 90 },
  { month: 'Feb', yours: 0, benchmark: 90 },
  { month: 'Mar', yours: 100, benchmark: 90 },
  { month: 'Apr', yours: 100, benchmark: 90 },
]

export type ComplaintsTag = {
  label: string
  percent?: number
  variant?: 'danger' | 'primary'
}

export type ComplaintsFooterGroup = {
  title: string
  tags: ComplaintsTag[]
}

export const TXN_COMPLAINTS_FOOTER: ComplaintsFooterGroup[] = [
  {
    title: 'Top issues (Apr)',
    tags: [
      { label: 'My bus broke down or...', percent: 60, variant: 'danger' },
      { label: 'Bus Operator Service', percent: 30, variant: 'danger' },
      { label: 'I felt unsafe during the j...', percent: 10, variant: 'danger' },
    ],
  },
  {
    title: 'Top Routes with no. of Complaints',
    tags: [
      { label: 'Badvel-Bangalore', percent: 20, variant: 'danger' },
      { label: 'Kadapa-Bangalore', percent: 20, variant: 'danger' },
      { label: 'Bangalore-Pamuru...', percent: 10, variant: 'danger' },
      { label: '+ 5', variant: 'primary' },
    ],
  },
]

export const AVG_TAT_FOOTER: ComplaintsFooterGroup[] = [
  {
    title: 'Issues with high TAT',
    tags: [
      { label: '#1 Bus Operator S...', variant: 'danger' },
      { label: '#2 I felt unsafe dur...', variant: 'danger' },
      { label: '+ 1', variant: 'primary' },
    ],
  },
  {
    title: 'Reply on comments',
    tags: [
      { label: '24hr + 0%', variant: 'danger' },
      { label: '48hr + 0%', variant: 'danger' },
    ],
  },
]

export const CSAT_FOOTER_NOTE =
  'CSAT(%) Shows how satisfied customers were with your resolution provided.'

export const COMPLAINTS_BENCHMARK_LABEL = 'Top Primo BOs'

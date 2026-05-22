export const SPONSORED_TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'live', label: 'Live' },
  { id: 'fulfilled', label: 'Fulfilled' },
] as const

export const SUMMARY_STATS = [
  { id: 'scheduled', label: 'Scheduled', value: 0, accent: 'border-l-primary' },
  { id: 'live', label: 'Live', value: 0, accent: 'border-l-success' },
  { id: 'paused', label: 'Paused', value: 0, accent: 'border-l-warning' },
  { id: 'fulfilled', label: 'Fulfilled', value: 16, accent: 'border-l-secondary-900' },
] as const

export type RecommendedRoute = {
  id: string
  route: string
  services: number
  clicks: number
  costPerClick: number
  totalBudget: number
  startDate: string
  campaignDOJs: string
}

export const RECOMMENDED_ROUTES: RecommendedRoute[] = [
  {
    id: '1',
    route: 'Bangalore - Nellore',
    services: 12,
    clicks: 3000,
    costPerClick: 14,
    totalBudget: 42000,
    startDate: '01 Jun 2026',
    campaignDOJs: '15',
  },
  {
    id: '2',
    route: 'Nellore - Bangalore',
    services: 10,
    clicks: 2850,
    costPerClick: 14,
    totalBudget: 39900,
    startDate: '01 Jun 2026',
    campaignDOJs: '12',
  },
  {
    id: '3',
    route: 'Hyderabad - Vijayawada',
    services: 8,
    clicks: 2100,
    costPerClick: 12,
    totalBudget: 25200,
    startDate: '05 Jun 2026',
    campaignDOJs: '10',
  },
]

export type ClicksServedDay = {
  date: string
  clicks: number
}

export type FulfilledCampaign = {
  id: string
  code: string
  status: 'FULFILLED' | 'PARTIALLY FULFILLED'
  startDate: string
  durationDays: number
  dojRange: string
  clicksUsed: number
  clicksTotal: number
  cpc: number
  amountSpent: number
  totalBudget: number
  seats: number
  revenue: number
  clicksServed: ClicksServedDay[]
}

export const FULFILLED_SUMMARY = {
  amountSpent: 46882,
  campaignSeats: 309,
  campaignRevenue: 251230.3,
}

export const FULFILLED_CAMPAIGNS: FulfilledCampaign[] = [
  {
    id: '1',
    code: '23754_KAN-BAN_0909_1509',
    status: 'FULFILLED',
    startDate: 'Sep 07, 2025',
    durationDays: 9,
    dojRange: 'Sep 9, 2025 - Sep 15, 2025',
    clicksUsed: 346,
    clicksTotal: 345,
    cpc: 6,
    amountSpent: 2076,
    totalBudget: 2070,
    seats: 27,
    revenue: 17356.7,
    clicksServed: [
      { date: 'Sep 07', clicks: 42 },
      { date: 'Sep 08', clicks: 55 },
      { date: 'Sep 09', clicks: 48 },
      { date: 'Sep 10', clicks: 62 },
      { date: 'Sep 11', clicks: 38 },
      { date: 'Sep 12', clicks: 51 },
      { date: 'Sep 13', clicks: 44 },
      { date: 'Sep 14', clicks: 58 },
      { date: 'Sep 15', clicks: 48 },
    ],
  },
  {
    id: '2',
    code: '23754_BAN-KAN_0809_1409',
    status: 'PARTIALLY FULFILLED',
    startDate: 'Aug 12, 2025',
    durationDays: 14,
    dojRange: 'Aug 15, 2025 - Aug 28, 2025',
    clicksUsed: 520,
    clicksTotal: 600,
    cpc: 12,
    amountSpent: 6240,
    totalBudget: 7200,
    seats: 45,
    revenue: 42180.5,
    clicksServed: [
      { date: 'Aug 15', clicks: 35 },
      { date: 'Aug 18', clicks: 42 },
      { date: 'Aug 20', clicks: 55 },
      { date: 'Aug 22', clicks: 48 },
      { date: 'Aug 25', clicks: 60 },
      { date: 'Aug 28', clicks: 52 },
    ],
  },
  {
    id: '3',
    code: '23754_HYD-VJA_0106_0900',
    status: 'FULFILLED',
    startDate: 'Jun 01, 2025',
    durationDays: 7,
    dojRange: 'Jun 3, 2025 - Jun 9, 2025',
    clicksUsed: 280,
    clicksTotal: 280,
    cpc: 8,
    amountSpent: 2240,
    totalBudget: 2240,
    seats: 32,
    revenue: 28940.0,
    clicksServed: [
      { date: 'Jun 03', clicks: 40 },
      { date: 'Jun 04', clicks: 38 },
      { date: 'Jun 05', clicks: 45 },
      { date: 'Jun 06', clicks: 42 },
      { date: 'Jun 07', clicks: 50 },
      { date: 'Jun 08', clicks: 35 },
      { date: 'Jun 09', clicks: 30 },
    ],
  },
  {
    id: '4',
    code: '23754_NEL-BAN_1505_1800',
    status: 'FULFILLED',
    startDate: 'May 15, 2025',
    durationDays: 10,
    dojRange: 'May 18, 2025 - May 27, 2025',
    clicksUsed: 410,
    clicksTotal: 400,
    cpc: 10,
    amountSpent: 4100,
    totalBudget: 4000,
    seats: 38,
    revenue: 35620.8,
    clicksServed: [
      { date: 'May 18', clicks: 44 },
      { date: 'May 20', clicks: 52 },
      { date: 'May 22', clicks: 48 },
      { date: 'May 24', clicks: 55 },
      { date: 'May 27', clicks: 41 },
    ],
  },
]

export const PRICE_ALERT_HUBS = ['Default', 'South Hub', 'North Hub', 'East Hub'] as const

export type PriceAlertRoute = {
  id: string
  label: string
  hasActiveServices: boolean
}

export const PRICE_ALERT_ROUTES: PriceAlertRoute[] = [
  { id: 'hyd-blr', label: 'Hyderabad to Bangalore', hasActiveServices: false },
  { id: 'nellore-blr', label: 'Nellore to Bangalore', hasActiveServices: true },
  { id: 'kadapa-blr', label: 'Kadapa to Bangalore', hasActiveServices: true },
  { id: 'badvel-blr', label: 'Badvel to Bangalore', hasActiveServices: false },
  { id: 'bangalore-hyd', label: 'Bangalore to Hyderabad', hasActiveServices: true },
  { id: 'chennai-blr', label: 'Chennai to Bangalore', hasActiveServices: false },
]

export const PRICE_ALERT_META = {
  lastUpdated: '22-May-2026 03:11 PM',
  comparedAgainst: '22-May-2026 03:11 PM',
} as const

export const PRICE_ALERT_HUBS = ['Default', 'South Hub', 'North Hub', 'East Hub'] as const

const CUSTOM_HUBS_STORAGE_KEY = 'mybus-price-alert-custom-hubs'

export function getPriceAlertHubOptions(): string[] {
  if (typeof window === 'undefined') return [...PRICE_ALERT_HUBS]

  try {
    const stored = window.sessionStorage.getItem(CUSTOM_HUBS_STORAGE_KEY)
    const custom = stored ? (JSON.parse(stored) as string[]) : []
    const merged = [...PRICE_ALERT_HUBS, ...custom.filter((hub) => !PRICE_ALERT_HUBS.includes(hub as (typeof PRICE_ALERT_HUBS)[number]))]
    return merged
  } catch {
    return [...PRICE_ALERT_HUBS]
  }
}

export function savePriceAlertHub(name: string, routeIds: string[]) {
  const trimmed = name.trim()
  if (!trimmed) return

  const existing = getPriceAlertHubOptions()
  if (!existing.includes(trimmed)) {
    const custom = existing.filter(
      (hub) => !PRICE_ALERT_HUBS.includes(hub as (typeof PRICE_ALERT_HUBS)[number]),
    )
    custom.push(trimmed)
    window.sessionStorage.setItem(CUSTOM_HUBS_STORAGE_KEY, JSON.stringify(custom))
  }

  window.sessionStorage.setItem(
    `mybus-price-alert-hub-routes:${trimmed}`,
    JSON.stringify(routeIds),
  )
}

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

const DEFAULT_HUB_ROUTES: Record<string, string[]> = {
  Default: PRICE_ALERT_ROUTES.map((route) => route.id),
  'South Hub': ['nellore-blr', 'kadapa-blr', 'badvel-blr', 'hyd-blr'],
  'North Hub': ['bangalore-hyd', 'chennai-blr', 'hyd-blr'],
  'East Hub': ['chennai-blr', 'nellore-blr', 'kadapa-blr'],
}

export function getHubRouteIds(hubName: string): string[] {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.sessionStorage.getItem(`mybus-price-alert-hub-routes:${hubName}`)
      if (stored) return JSON.parse(stored) as string[]
    } catch {
      // fall through to defaults
    }
  }

  return (
    DEFAULT_HUB_ROUTES[hubName] ??
    PRICE_ALERT_ROUTES.filter((route) => route.hasActiveServices).map((route) => route.id)
  )
}

export function updatePriceAlertHub(originalName: string, newName: string, routeIds: string[]) {
  const trimmedOriginal = originalName.trim()
  const trimmedNew = newName.trim()
  if (!trimmedNew) return

  if (trimmedOriginal !== trimmedNew && typeof window !== 'undefined') {
    window.sessionStorage.removeItem(`mybus-price-alert-hub-routes:${trimmedOriginal}`)

    const isBuiltIn = PRICE_ALERT_HUBS.includes(
      trimmedOriginal as (typeof PRICE_ALERT_HUBS)[number],
    )
    if (!isBuiltIn) {
      try {
        const stored = window.sessionStorage.getItem(CUSTOM_HUBS_STORAGE_KEY)
        const custom = stored ? (JSON.parse(stored) as string[]) : []
        const nextCustom = custom
          .filter((hub) => hub !== trimmedOriginal)
          .filter((hub) => !PRICE_ALERT_HUBS.includes(hub as (typeof PRICE_ALERT_HUBS)[number]))
        window.sessionStorage.setItem(CUSTOM_HUBS_STORAGE_KEY, JSON.stringify(nextCustom))
      } catch {
        // ignore storage errors
      }
    }
  }

  savePriceAlertHub(trimmedNew, routeIds)
}

export const PRICE_ALERT_META = {
  lastUpdated: '22-May-2026 03:11 PM',
  comparedAgainst: '22-May-2026 03:11 PM',
} as const

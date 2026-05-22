export const IRHC_TABS = [
  { id: 'search', label: 'Search Route' },
  { id: 'status', label: 'Status' },
] as const

export type IrhcTabId = (typeof IRHC_TABS)[number]['id']

export type RouteSearchResult = {
  id: string
  route: string
  date: string
  services: number
  viaRoute: boolean
}

export type IrRefreshRequest = {
  key: string
  route: string
  triggeredAt: string
  status: 'Completed' | 'In Progress' | 'Failed'
}

export const IR_REQUESTS_LAST_7_DAYS: IrRefreshRequest[] = []

export function findRoutesForSearch(
  source: string,
  destination: string,
  includeVia: boolean,
): RouteSearchResult[] {
  const src = source.trim().toLowerCase()
  const dest = destination.trim().toLowerCase()
  if (!src || !dest) return []

  const matchesCorridor =
    (src.includes('bangalore') && dest.includes('kanigiri')) ||
    (src.includes('kanigiri') && dest.includes('bangalore')) ||
    src.includes('bengaluru') ||
    dest.includes('bengaluru')

  if (!matchesCorridor) return []

  const direct: RouteSearchResult[] = [
    {
      id: 'r1',
      route: 'Bangalore - Kanigiri',
      date: '',
      services: 4,
      viaRoute: false,
    },
    {
      id: 'r2',
      route: 'Kanigiri - Bangalore',
      date: '',
      services: 3,
      viaRoute: false,
    },
  ]

  const via: RouteSearchResult[] = includeVia
    ? [
        {
          id: 'r3',
          route: 'Bangalore - Hyderabad - Kanigiri',
          date: '',
          services: 2,
          viaRoute: true,
        },
      ]
    : []

  return [...direct, ...via]
}

export function filterIrRequests(query: string): IrRefreshRequest[] {
  const q = query.trim().toLowerCase()
  if (!q) return IR_REQUESTS_LAST_7_DAYS
  return IR_REQUESTS_LAST_7_DAYS.filter((r) => r.key.toLowerCase().includes(q))
}

export const SERVICE_NOTES_TABS = [
  { id: 'global', label: 'Global / Company Level' },
  { id: 'service', label: 'Service Level' },
] as const

export type ServiceNotesTabId = (typeof SERVICE_NOTES_TABS)[number]['id']

export const LUGGAGE_WEIGHT_OPTIONS = ['15', '20', '25', '30'] as const
export const LUGGAGE_PIECES_OPTIONS = ['1', '2', '3', '4'] as const
export const CHILD_AGE_OPTIONS = ['2', '3', '4', '5', '6'] as const

export type PolicyServiceRow = {
  id: string
  time: string
  route: string
  source: string
  destination: string
}

export const POLICY_SERVICES: PolicyServiceRow[] = [
  {
    id: 'p1',
    time: '07:30 PM',
    route: 'Bangalore - Kanigiri',
    source: 'Bangalore',
    destination: 'Kanigiri',
  },
  {
    id: 'p2',
    time: '08:15 PM',
    route: 'Bangalore - Kanigiri',
    source: 'Bangalore',
    destination: 'Kanigiri',
  },
  {
    id: 'p3',
    time: '08:00 PM',
    route: 'Kanigiri - Bangalore',
    source: 'Kanigiri',
    destination: 'Bangalore',
  },
]

export function findPolicyServices(source: string, destination: string): PolicyServiceRow[] {
  const src = source.trim().toLowerCase()
  const dest = destination.trim().toLowerCase()
  if (!src || !dest) return []

  return POLICY_SERVICES.filter(
    (s) =>
      (s.source.toLowerCase().includes(src) || src.includes(s.source.toLowerCase())) &&
      (s.destination.toLowerCase().includes(dest) ||
        dest.includes(s.destination.toLowerCase())),
  )
}

export type GlobalPolicyState = {
  excessBaggageKg: string
  freeLuggagePieces: string
  childTicketAge: string
  routePassThrough: string[]
  routeStartsFrom: string
  changeBusAt: string[]
}

export const DEFAULT_GLOBAL_POLICY: GlobalPolicyState = {
  excessBaggageKg: '20',
  freeLuggagePieces: '2',
  childTicketAge: '4',
  routePassThrough: [],
  routeStartsFrom: '',
  changeBusAt: [],
}

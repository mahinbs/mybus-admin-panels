export const SMS_LINK_SENT_CHART = [
  { name: 'Link not sent', value: 100, color: '#D97706' },
  { name: 'Link sent', value: 0, color: '#3B82F6' },
] as const

export const SMS_LINK_NOT_SENT_REASONS = [
  { name: 'GPS Not available', value: 0, color: '#3B82F6' },
  { name: 'Vehicle Not assigned', value: 119, color: '#D97706' },
  { name: 'Vehicle Wrongly assigned', value: 0, color: '#9333EA' },
] as const

export const SMS_FILTER_SOURCES = [
  'All source',
  'Bangalore',
  'Hyderabad',
  'Kanigiri',
  'Proddutur',
  'Porumamilla',
] as const

export const SMS_FILTER_DESTINATIONS = [
  'All destination',
  'Bangalore',
  'Hyderabad',
  'Kanigiri',
  'Proddutur',
  'Porumamilla',
] as const

export const SMS_STATUS_FILTERS = ['SMS Status(All)', 'Link sent', 'Link not sent'] as const

export type SmsServiceRow = {
  id: string
  vehicleNo: string
  time: string
  route: string
  routeCode: string
  totalPnr: number
  linkSent: number
  serviceStatus: string
}

export type SmsNotSentPassenger = {
  id: string
  name: string
  mobileNo: string
  pnr: string
  boardingPoint: string
  reason: string
}

export const SMS_TODAY_SERVICES: SmsServiceRow[] = [
  {
    id: '1',
    vehicleNo: 'NOT ASSIGNED',
    time: '19:30',
    route: 'Bangalore - Kanigiri',
    routeCode: 'RNABANGALORE-KANIGIRI-0745PM',
    totalPnr: 15,
    linkSent: 0,
    serviceStatus: 'Yet To Start',
  },
  {
    id: '2',
    vehicleNo: 'NOT ASSIGNED',
    time: '19:45',
    route: 'Bangalore - Porumamilla',
    routeCode: 'RNABANGALORE-PORUMAMILLA-0815PM',
    totalPnr: 10,
    linkSent: 0,
    serviceStatus: 'Yet To Start',
  },
  {
    id: '3',
    vehicleNo: 'NOT ASSIGNED',
    time: '19:50',
    route: 'Bangalore - Proddutur',
    routeCode: 'RNABANGALORE-PRODDUTUR-0820PM',
    totalPnr: 10,
    linkSent: 0,
    serviceStatus: 'Yet To Start',
  },
  {
    id: '4',
    vehicleNo: 'NOT ASSIGNED',
    time: '20:00',
    route: 'Hyderabad - Bangalore',
    routeCode: 'RNAHYDERABAD-BANGALORE-0830PM',
    totalPnr: 7,
    linkSent: 0,
    serviceStatus: 'Yet To Start',
  },
  {
    id: '5',
    vehicleNo: 'NOT ASSIGNED',
    time: '21:15',
    route: 'Kanigiri - Bangalore',
    routeCode: 'RNAKANIGIRI-BANGALORE-0945PM',
    totalPnr: 12,
    linkSent: 0,
    serviceStatus: 'Yet To Start',
  },
  {
    id: '6',
    vehicleNo: 'NOT ASSIGNED',
    time: '22:00',
    route: 'Nellore - Bangalore',
    routeCode: 'RNANELLORE-BANGALORE-1030PM',
    totalPnr: 1,
    linkSent: 0,
    serviceStatus: 'Yet To Start',
  },
]

export const SMS_NOT_SENT_PASSENGERS: Record<string, SmsNotSentPassenger[]> = {
  '1': [
    {
      id: 'p1',
      name: 'mabunni',
      mobileNo: 'a8f3c2d1e9b0476a1c2d3e4f5a6b7c8d',
      pnr: 'TV6J16628691',
      boardingPoint: 'MARATHAHALLI MULTIPLEX',
      reason: 'noAssignment',
    },
    {
      id: 'p2',
      name: 'Aaqil',
      mobileNo: 'b7e2d1c0f8a9465b0c1d2e3f4a5b6c7d',
      pnr: 'TV6J16628702',
      boardingPoint: 'ITI Gate',
      reason: 'noAssignment',
    },
    {
      id: 'p3',
      name: 'Anusha',
      mobileNo: 'c6d1e0b9f7a8354a9b0c1d2e3f4a5b6c7',
      pnr: 'TV6J16628715',
      boardingPoint: 'Silk Board',
      reason: 'noAssignment',
    },
  ],
  '2': [
    {
      id: 'p4',
      name: 'Ravi Kumar',
      mobileNo: 'd5c0e9a8f6b7243a8b9c0d1e2f3a4b5c6',
      pnr: 'TV6J16628801',
      boardingPoint: 'Majestic',
      reason: 'noAssignment',
    },
  ],
}

/** Fallback passengers when service has no explicit list */
export function getPassengersForService(row: SmsServiceRow): SmsNotSentPassenger[] {
  const existing = SMS_NOT_SENT_PASSENGERS[row.id]
  if (existing?.length) return existing

  return Array.from({ length: Math.min(row.totalPnr, 3) }, (_, i) => ({
    id: `${row.id}-gen-${i}`,
    name: `Passenger ${i + 1}`,
    mobileNo: `${row.id}${i}f4a8b2c1d0e9f7a6b5c4d3e2f1a0b9`,
    pnr: `TV6J${16629000 + i}`,
    boardingPoint: 'Boarding point TBD',
    reason: 'noAssignment',
  }))
}

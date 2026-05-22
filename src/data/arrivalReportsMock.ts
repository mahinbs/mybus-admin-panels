export const ASSIGNED_SERVICES_CHART = [
  { name: 'Correctly assigned', value: 10, color: '#16A34A' },
  { name: 'Wrongly assigned', value: 0, color: '#DC2626' },
  { name: 'Not assigned', value: 0, color: '#9CA3AF' },
] as const

export const BOARDING_PUNCTUALITY_CHART = [
  { name: 'On time', value: 55, color: '#16A34A' },
  { name: 'Delayed', value: 31, color: '#DC2626' },
  { name: 'Not detected', value: 14, color: '#9CA3AF' },
] as const

export const DROPPING_PUNCTUALITY_CHART = [
  { name: 'On time', value: 53, color: '#16A34A' },
  { name: 'Delayed', value: 37, color: '#DC2626' },
  { name: 'Not detected', value: 10, color: '#9CA3AF' },
] as const

export type ArrivalTabId = 'boarding' | 'dropping' | 'passengers'

export const ARRIVAL_TABS: { id: ArrivalTabId; label: string }[] = [
  { id: 'boarding', label: 'Boarding Point' },
  { id: 'dropping', label: 'Dropping Point' },
  { id: 'passengers', label: 'Passengers' },
]

export type ArrivalService = {
  id: string
  route: string
  status: string
  routeCode: string
  vehicleId: string
  passengerCount: number
  boardingDate: string
  droppingDate: string
}

export type ArrivalStop = {
  id: string
  name: string
  subtitle: string
  time: string
  statusLabel: string
  statusTone: 'early' | 'late' | 'neutral' | 'warning'
  lat: number
  lng: number
}

export type ArrivalPassenger = {
  id: string
  name: string
  mobile: string
  boardingPoint: string
  trackingSms: string
  prevBpSms: string
}

export const ARRIVAL_SERVICES: ArrivalService[] = [
  {
    id: '1',
    route: 'Bangalore - Kanigiri',
    status: 'Assigned',
    routeCode: 'RNABANGALORE-KANIGIRI-0745PM',
    vehicleId: 'AR01S3339',
    passengerCount: 17,
    boardingDate: '21-May-2026',
    droppingDate: '22-May-2026',
  },
  {
    id: '2',
    route: 'Bangalore - Nellore',
    status: 'Assigned',
    routeCode: 'RNABANGALORE-NELLORE-0815PM',
    vehicleId: 'AR01S3340',
    passengerCount: 12,
    boardingDate: '21-May-2026',
    droppingDate: '22-May-2026',
  },
  {
    id: '3',
    route: 'Bangalore - Porumamilla',
    status: 'Assigned',
    routeCode: 'RNABANGALORE-PORUMAMILLA-0830PM',
    vehicleId: 'AR01S3341',
    passengerCount: 9,
    boardingDate: '21-May-2026',
    droppingDate: '22-May-2026',
  },
  {
    id: '4',
    route: 'Bangalore - Proddutur',
    status: 'Assigned',
    routeCode: 'RNABANGALORE-PRODDUTUR-0900PM',
    vehicleId: 'AR01S3342',
    passengerCount: 11,
    boardingDate: '21-May-2026',
    droppingDate: '22-May-2026',
  },
  {
    id: '5',
    route: 'Hyderabad - Kadapa',
    status: 'Assigned',
    routeCode: 'RNAHYDERABAD-KADAPA-1030PM',
    vehicleId: 'AR01S3343',
    passengerCount: 8,
    boardingDate: '21-May-2026',
    droppingDate: '22-May-2026',
  },
]

export const BOARDING_STOPS: Record<string, ArrivalStop[]> = {
  '1': [
    {
      id: 'b1',
      name: 'KALASIPALYA',
      subtitle: 'Bus stand',
      time: '07:30 PM',
      statusLabel: '-72 mins',
      statusTone: 'early',
      lat: 12.9634,
      lng: 77.5774,
    },
    {
      id: 'b2',
      name: 'DAIRY CIRCLE',
      subtitle: 'Water Tank',
      time: '07:45 PM',
      statusLabel: 'Not Recorded',
      statusTone: 'warning',
      lat: 12.9345,
      lng: 77.6022,
    },
    {
      id: 'b3',
      name: 'Kormangala',
      subtitle: 'Bus stand',
      time: '07:55 PM',
      statusLabel: '+38 mins late arrival',
      statusTone: 'late',
      lat: 12.9352,
      lng: 77.6245,
    },
    {
      id: 'b4',
      name: 'MADIWALA',
      subtitle: 'Bus stand',
      time: '08:15 PM',
      statusLabel: '+17 mins late arrival',
      statusTone: 'late',
      lat: 12.9216,
      lng: 77.6102,
    },
    {
      id: 'b5',
      name: 'SILK BOARD',
      subtitle: 'Bus stand',
      time: '08:25 PM',
      statusLabel: '+7 mins late arrival',
      statusTone: 'neutral',
      lat: 12.9176,
      lng: 77.6233,
    },
  ],
}

export const DROPPING_STOPS: Record<string, ArrivalStop[]> = {
  '1': [
    {
      id: 'd1',
      name: 'Madanapalli',
      subtitle: 'bus stand',
      time: '01:10 AM',
      statusLabel: '+27 mins late arrival',
      statusTone: 'late',
      lat: 13.5503,
      lng: 78.5025,
    },
    {
      id: 'd2',
      name: 'Rayachoti Bus Stand',
      subtitle: 'Bus Stop',
      time: '02:10 AM',
      statusLabel: '+38 mins late arrival',
      statusTone: 'late',
      lat: 14.0552,
      lng: 78.7516,
    },
    {
      id: 'd3',
      name: 'Kadapa',
      subtitle: 'Bus Stop',
      time: '03:30 AM',
      statusLabel: '+32 mins late arrival',
      statusTone: 'late',
      lat: 14.4673,
      lng: 78.8242,
    },
    {
      id: 'd4',
      name: 'Badvel',
      subtitle: 'Bus Stop',
      time: '04:30 AM',
      statusLabel: '+50 mins late arrival',
      statusTone: 'late',
      lat: 14.7451,
      lng: 79.0628,
    },
    {
      id: 'd5',
      name: 'Chennur By Pass',
      subtitle: 'BY PASS',
      time: '04:45 AM',
      statusLabel: 'Not Recorded',
      statusTone: 'warning',
      lat: 14.6274,
      lng: 79.144,
    },
    {
      id: 'd6',
      name: 'Khajipeta Bypass',
      subtitle: 'BY PASS',
      time: '05:15 AM',
      statusLabel: '-38 mins',
      statusTone: 'early',
      lat: 14.4321,
      lng: 79.1832,
    },
    {
      id: 'd7',
      name: 'Kanigiri',
      subtitle: 'Bus stand',
      time: '06:00 AM',
      statusLabel: 'Destination',
      statusTone: 'neutral',
      lat: 15.4066,
      lng: 79.506,
    },
  ],
}

export const ARRIVAL_PASSENGERS: Record<string, ArrivalPassenger[]> = {
  '1': [
    {
      id: 'p1',
      name: 'Anjali',
      mobile: 'a8f3c2d1e9b0476a1c2d3e4f5a6b7c8d',
      boardingPoint: 'MARATHAHALLI MULTIPLEX',
      trackingSms: 'NA',
      prevBpSms: 'NA',
    },
    {
      id: 'p2',
      name: 'p vanaja Reddy',
      mobile: 'b7e2d1c0f8a9465b0c1d2e3f4a5b6c7d',
      boardingPoint: 'SILK BOARD',
      trackingSms: 'NA',
      prevBpSms: 'NA',
    },
    {
      id: 'p3',
      name: 'Shareena',
      mobile: 'c6d1e0b9f7a8354a9b0c1d2e3f4a5b6c7',
      boardingPoint: 'TIN FACTORY',
      trackingSms: 'NA',
      prevBpSms: 'NA',
    },
  ],
}

export function getStopsForService(
  serviceId: string,
  tab: 'boarding' | 'dropping',
): ArrivalStop[] {
  const map = tab === 'boarding' ? BOARDING_STOPS : DROPPING_STOPS
  return map[serviceId] ?? map['1'] ?? []
}

export function getPassengersForService(serviceId: string): ArrivalPassenger[] {
  return ARRIVAL_PASSENGERS[serviceId] ?? ARRIVAL_PASSENGERS['1'] ?? []
}

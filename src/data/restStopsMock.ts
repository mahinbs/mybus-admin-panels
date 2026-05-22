export const REST_STOPS_STEPS = [
  {
    id: 1,
    title: 'Select Source and Destination and Search.',
  },
  {
    id: 2,
    title: 'Choose your Service and Continue.',
  },
  {
    id: 3,
    title: 'Assign Reststop from Map and click Next.',
  },
  {
    id: 4,
    title: 'Configure Time and Duration and Save.',
  },
] as const

export type RestStopService = {
  id: string
  time: string
  route: string
  serviceId: string
  source: string
  destination: string
}

export const REST_STOP_SERVICES: RestStopService[] = [
  {
    id: 's1',
    time: '07:30 PM',
    route: 'Bangalore - Kanigiri',
    serviceId: 'Service ID : 2847193',
    source: 'Bangalore',
    destination: 'Kanigiri',
  },
  {
    id: 's2',
    time: '08:15 PM',
    route: 'Bangalore - Kanigiri',
    serviceId: 'Service ID : 2847195',
    source: 'Bangalore',
    destination: 'Kanigiri',
  },
  {
    id: 's3',
    time: '09:00 PM',
    route: 'Bangalore - Kanigiri',
    serviceId: 'Service ID : 2847197',
    source: 'Bangalore',
    destination: 'Kanigiri',
  },
  {
    id: 's4',
    time: '08:00 PM',
    route: 'Kanigiri - Bangalore',
    serviceId: 'Service ID : 2847194',
    source: 'Kanigiri',
    destination: 'Bangalore',
  },
]

export type RestStopMapPoint = {
  id: string
  name: string
  subtitle: string
  lat: number
  lng: number
}

/** Suggested rest stops along Bangalore ↔ Kanigiri corridor */
export const REST_STOP_MAP_POINTS: RestStopMapPoint[] = [
  {
    id: 'rs1',
    name: 'Chittoor Highway Dhaba',
    subtitle: 'NH 40, Andhra Pradesh',
    lat: 13.2148,
    lng: 79.0942,
  },
  {
    id: 'rs2',
    name: 'Madanapalle Food Court',
    subtitle: 'Madanapalle, Andhra Pradesh',
    lat: 13.5503,
    lng: 78.5025,
  },
  {
    id: 'rs3',
    name: 'Punganur Bus Lounge',
    subtitle: 'Punganur, Andhra Pradesh',
    lat: 13.3645,
    lng: 78.5711,
  },
  {
    id: 'rs4',
    name: 'Kadiri Refreshment Stop',
    subtitle: 'Kadiri, Andhra Pradesh',
    lat: 14.1121,
    lng: 78.1608,
  },
  {
    id: 'rs5',
    name: 'Dharmavaram Highway Inn',
    subtitle: 'Dharmavaram, Andhra Pradesh',
    lat: 14.4122,
    lng: 77.7199,
  },
]

export const ROUTE_ENDPOINTS = {
  Bangalore: { lat: 12.9716, lng: 77.5946, label: 'Bangalore' },
  Kanigiri: { lat: 15.4021, lng: 79.9933, label: 'Kanigiri' },
} as const

export type RestStopTimeConfig = {
  restStopId: string
  name: string
  arrivalTime: string
  durationMinutes: string
}

export function findServicesForRoute(source: string, destination: string): RestStopService[] {
  const src = source.trim().toLowerCase()
  const dest = destination.trim().toLowerCase()
  if (!src || !dest) return []

  return REST_STOP_SERVICES.filter(
    (s) =>
      (s.source.toLowerCase().includes(src) || src.includes(s.source.toLowerCase())) &&
      (s.destination.toLowerCase().includes(dest) ||
        dest.includes(s.destination.toLowerCase())),
  )
}

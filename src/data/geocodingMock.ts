export const GEOCODING_LEGEND = [
  { id: 'not', label: 'Not Geocoded', color: '#DC2626' },
  { id: 'geocoded', label: 'Geocoded', color: '#16A34A' },
  { id: 'low', label: 'Low detection', color: '#D97706' },
] as const

export const BOARDING_GEO_SUMMARY = {
  notGeocodedPercent: 0,
  notGeocodedCount: 0,
  geocodedPercent: 77.78,
  geocodedCount: 56,
  lowDetectionPercent: 22.22,
  lowDetectionCount: 16,
}

export const DROPPING_GEO_SUMMARY = {
  notGeocodedPercent: 0,
  notGeocodedCount: 0,
  geocodedPercent: 63.64,
  geocodedCount: 77,
  lowDetectionPercent: 36.36,
  lowDetectionCount: 44,
}

export const GEOCODING_TABS = [
  { id: 'service', label: 'Service level' },
  { id: 'point', label: 'Boarding & Dropping point level' },
] as const

export type GeocodingTabId = (typeof GEOCODING_TABS)[number]['id']

export const SERVICE_LEVEL_SORT = [
  'Sort: High to low pax impacted',
  'Sort: Low to high pax impacted',
  'Sort: High low detection',
] as const

export const POINT_LEVEL_SORT = [
  'Sort: Low to high geocoded services',
  'Sort: High to low geocoded services',
] as const

export type GeoServiceRow = {
  id: string
  time: string
  route: string
  routeCode: string
  notGeocoded: number
  totalBpDp: number
  lowDetectionCount: number
  lowDetectionPercent: number
  alert: string
  paxImpacted: number
  lowDetectionOnly?: boolean
}

export const GEO_SERVICE_ROWS: GeoServiceRow[] = [
  {
    id: '0',
    time: '07:50 PM',
    route: 'Bangalore - Proddutur',
    routeCode: 'RNABANGALORE-PRODDUTUR-0750PM',
    notGeocoded: 0,
    totalBpDp: 19,
    lowDetectionCount: 2,
    lowDetectionPercent: 10.53,
    alert: 'Issue with 1 high transacted BPs/DPs, 7 pax impacted',
    paxImpacted: 7,
  },
  {
    id: '1',
    time: '07:30 PM',
    route: 'Kanigiri - Bangalore',
    routeCode: 'RNAKANIGIRI-BANGALORE-0730PM',
    notGeocoded: 0,
    totalBpDp: 26,
    lowDetectionCount: 20,
    lowDetectionPercent: 76.92,
    alert: 'Issue with 11 high transacted BPs/DPs, 121 pax impacted',
    paxImpacted: 121,
    lowDetectionOnly: true,
  },
  {
    id: '2',
    time: '08:15 PM',
    route: 'Bangalore - Nellore',
    routeCode: 'RNABANGALORE-NELLORE-0815PM',
    notGeocoded: 0,
    totalBpDp: 22,
    lowDetectionCount: 8,
    lowDetectionPercent: 36.36,
    alert: 'Issue with 4 high transacted BPs/DPs, 48 pax impacted',
    paxImpacted: 48,
  },
  {
    id: '3',
    time: '09:00 PM',
    route: 'Hyderabad - Bangalore',
    routeCode: 'RNAHYDERABAD-BANGALORE-0900PM',
    notGeocoded: 0,
    totalBpDp: 18,
    lowDetectionCount: 5,
    lowDetectionPercent: 27.78,
    alert: 'Issue with 2 high transacted BPs/DPs, 31 pax impacted',
    paxImpacted: 31,
  },
  {
    id: '4',
    time: '10:30 PM',
    route: 'Bangalore - Porumamilla',
    routeCode: 'RNABANGALORE-PORUMAMILLA-1030PM',
    notGeocoded: 0,
    totalBpDp: 15,
    lowDetectionCount: 4,
    lowDetectionPercent: 26.67,
    alert: 'Issue with 3 high transacted BPs/DPs, 22 pax impacted',
    paxImpacted: 22,
  },
  {
    id: '5',
    time: '11:00 PM',
    route: 'Kadapa - Bangalore',
    routeCode: 'RNAKADAPA-BANGALORE-1100PM',
    notGeocoded: 0,
    totalBpDp: 12,
    lowDetectionCount: 2,
    lowDetectionPercent: 16.67,
    alert: 'Issue with 1 high transacted BPs/DPs, 9 pax impacted',
    paxImpacted: 9,
  },
  {
    id: '6',
    time: '06:45 PM',
    route: 'Bangalore - Proddutur',
    routeCode: 'RNABANGALORE-PRODDUTUR-0645PM',
    notGeocoded: 0,
    totalBpDp: 14,
    lowDetectionCount: 3,
    lowDetectionPercent: 21.43,
    alert: 'Issue with 2 high transacted BPs/DPs, 15 pax impacted',
    paxImpacted: 15,
  },
  {
    id: '7',
    time: '07:15 PM',
    route: 'Nellore - Bangalore',
    routeCode: 'RNNELLORE-BANGALORE-0715PM',
    notGeocoded: 0,
    totalBpDp: 10,
    lowDetectionCount: 1,
    lowDetectionPercent: 10,
    alert: 'Issue with 1 high transacted BPs/DPs, 6 pax impacted',
    paxImpacted: 6,
  },
  {
    id: '8',
    time: '08:45 PM',
    route: 'Bangalore - Kadapa',
    routeCode: 'RNABANGALORE-KADAPA-0845PM',
    notGeocoded: 0,
    totalBpDp: 11,
    lowDetectionCount: 2,
    lowDetectionPercent: 18.18,
    alert: 'Issue with 1 high transacted BPs/DPs, 8 pax impacted',
    paxImpacted: 8,
  },
  {
    id: '9',
    time: '09:30 PM',
    route: 'Chennai - Bangalore',
    routeCode: 'RNACHENNAI-BANGALORE-0930PM',
    notGeocoded: 0,
    totalBpDp: 9,
    lowDetectionCount: 0,
    lowDetectionPercent: 0,
    alert: 'No high transacted BP/DP issues',
    paxImpacted: 0,
  },
  {
    id: '10',
    time: '10:00 PM',
    route: 'Bangalore - Hosur',
    routeCode: 'RNABANGALORE-HOSUR-1000PM',
    notGeocoded: 0,
    totalBpDp: 8,
    lowDetectionCount: 1,
    lowDetectionPercent: 12.5,
    alert: 'Issue with 1 high transacted BPs/DPs, 4 pax impacted',
    paxImpacted: 4,
  },
]

export type GeoPointRow = {
  id: string
  pointId: string
  name: string
  subtitle: string
  geocoded: number
  totalServices: number
}

export const GEO_POINT_ROWS: GeoPointRow[] = [
  { id: '1', pointId: '23445314', name: 'Hoskote', subtitle: 'Bus Stop', geocoded: 1, totalServices: 1 },
  { id: '2', pointId: '23445102', name: 'MARATHAHALLI MULTIPLEX', subtitle: 'Boarding point', geocoded: 1, totalServices: 3 },
  { id: '3', pointId: '23445088', name: 'SILK BOARD', subtitle: 'Bus Stop', geocoded: 1, totalServices: 5 },
  { id: '4', pointId: '23445071', name: 'TIN FACTORY', subtitle: 'Bus Stop', geocoded: 1, totalServices: 2 },
  { id: '5', pointId: '23445055', name: 'Madiwala', subtitle: 'Bus stand', geocoded: 0, totalServices: 4 },
  { id: '6', pointId: '23445041', name: 'Kadapa Bus Stand', subtitle: 'Dropping point', geocoded: 1, totalServices: 6 },
  { id: '7', pointId: '23445029', name: 'Rayachoti', subtitle: 'Bus Stop', geocoded: 1, totalServices: 3 },
  { id: '8', pointId: '23445012', name: 'Badvel Bypass', subtitle: 'BY PASS', geocoded: 0, totalServices: 2 },
]

export const ITEMS_PER_PAGE_OPTIONS = ['10', '25', '50'] as const

export type GeoBpDpPoint = {
  id: string
  pointId: string
  time: string
  name: string
  address: string
  type: 'BP' | 'DP'
  lat: number
  lng: number
  latLongAvailable: boolean
  correctSequence: boolean
  lowDetection: boolean
  arrivalTime?: string
  haltDuration?: string
}

export type GeoHaltPoint = {
  id: string
  lat: number
  lng: number
  arrivalTime?: string
  haltDuration?: string
}

export type GeoServiceDetail = {
  service: GeoServiceRow
  points: GeoBpDpPoint[]
  halts: GeoHaltPoint[]
}

const SERVICE_GEO_OVERRIDES: Record<string, GeoServiceDetail> = {
  '4': {
    service: GEO_SERVICE_ROWS.find((row) => row.id === '4')!,
    points: [
      {
        id: 'bp-kalasipalyam',
        pointId: '23365565',
        time: '07:45 PM',
        name: 'Kalasipalyam (KR Market)',
        address: 'K R Market, Kalasipalyam, Bengaluru, Karnataka 560002',
        type: 'BP',
        lat: 12.9634,
        lng: 77.5775,
        latLongAvailable: true,
        correctSequence: true,
        lowDetection: true,
      },
      {
        id: 'dp-rayachoti',
        pointId: '23477589',
        time: '03:00 AM',
        name: 'Rayachoti Bus Stand',
        address: 'Bus Stand Road, Rayachoti, Andhra Pradesh 516269',
        type: 'DP',
        lat: 14.0551,
        lng: 78.7511,
        latLongAvailable: true,
        correctSequence: true,
        lowDetection: true,
        arrivalTime: 'May 18, 2026, 01:05:AM',
        haltDuration: '2 Minute(s) 10 second(s)',
      },
    ],
    halts: [
      { id: 'halt-hosur', lat: 12.7409, lng: 77.8253 },
      { id: 'halt-chittoor', lat: 13.2172, lng: 79.1003 },
      {
        id: 'halt-rayachoti',
        lat: 14.0551,
        lng: 78.7511,
        arrivalTime: 'May 18, 2026, 01:05:AM',
        haltDuration: '2 Minute(s) 10 second(s)',
      },
    ],
  },
}

export function getGeoServiceById(serviceId: string) {
  return GEO_SERVICE_ROWS.find((row) => row.id === serviceId)
}

export function getGeoServiceDetail(serviceId: string): GeoServiceDetail | null {
  if (SERVICE_GEO_OVERRIDES[serviceId]) {
    return SERVICE_GEO_OVERRIDES[serviceId]
  }

  const service = getGeoServiceById(serviceId)
  if (!service) return null

  const { source, destination } = parseServiceRouteHelper(service.route)
  const sourceCoord = getCityCoordHelper(source)
  const destCoord = getCityCoordHelper(destination)

  return {
    service,
    points: [
      {
        id: `${serviceId}-bp`,
        pointId: `23${serviceId.padStart(6, '0')}1`,
        time: service.time,
        name: `${source} Main Boarding Point`,
        address: `${source} central bus terminal`,
        type: 'BP',
        lat: sourceCoord.lat + 0.004,
        lng: sourceCoord.lng - 0.006,
        latLongAvailable: true,
        correctSequence: true,
        lowDetection: service.lowDetectionCount > 0,
      },
      {
        id: `${serviceId}-dp`,
        pointId: `23${serviceId.padStart(6, '0')}2`,
        time: '03:00 AM',
        name: `${destination} Bus Stand`,
        address: `${destination} central dropping point`,
        type: 'DP',
        lat: destCoord.lat,
        lng: destCoord.lng,
        latLongAvailable: true,
        correctSequence: true,
        lowDetection: service.lowDetectionCount > 0,
      },
    ],
    halts: getRouteWaypointsHelper(service.route).map((point, index) => ({
      id: `${serviceId}-halt-${index}`,
      lat: point.lat,
      lng: point.lng,
    })),
  }
}

function parseServiceRouteHelper(route: string) {
  const [source = 'Bangalore', destination = 'Bangalore'] = route.split(' - ')
  return { source: source.trim(), destination: destination.trim() }
}

function getCityCoordHelper(city: string) {
  const coords: Record<string, { lat: number; lng: number }> = {
    Bangalore: { lat: 12.9716, lng: 77.5946 },
    Kanigiri: { lat: 15.4021, lng: 79.9933 },
    Nellore: { lat: 14.4426, lng: 79.9865 },
    Hyderabad: { lat: 17.385, lng: 78.4867 },
    Porumamilla: { lat: 15.5167, lng: 78.8667 },
    Proddutur: { lat: 14.7502, lng: 78.5482 },
    Kadapa: { lat: 14.4673, lng: 78.8242 },
    Chennai: { lat: 13.0827, lng: 80.2707 },
    Hosur: { lat: 12.7409, lng: 77.8253 },
    Rayachoti: { lat: 14.0551, lng: 78.7511 },
  }
  return coords[city] ?? coords.Bangalore
}

function getRouteWaypointsHelper(route: string) {
  const key = route.replace(/\s*-\s*/g, '-')
  const lookup: Record<string, { lat: number; lng: number }[]> = {
    'Bangalore-Porumamilla': [
      { lat: 12.7409, lng: 77.8253 },
      { lat: 13.2172, lng: 79.1003 },
      { lat: 14.0551, lng: 78.7511 },
    ],
  }
  if (lookup[key]) return lookup[key]
  const { source, destination } = parseServiceRouteHelper(route)
  return [getCityCoordHelper(source), getCityCoordHelper(destination)]
}

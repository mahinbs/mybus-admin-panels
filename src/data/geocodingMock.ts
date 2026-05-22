export const GEOCODING_LEGEND = [
  { id: 'not', label: 'Not Geocoded', color: '#DC2626' },
  { id: 'geocoded', label: 'Geocoded', color: '#16A34A' },
  { id: 'low', label: 'Low detection', color: '#D97706' },
] as const

export const BOARDING_GEO_SUMMARY = {
  notGeocodedPercent: 0,
  geocodedPercent: 75,
  geocodedCount: 54,
  lowDetectionPercent: 25,
  lowDetectionCount: 18,
}

export const DROPPING_GEO_SUMMARY = {
  notGeocodedPercent: 0,
  geocodedPercent: 57.14,
  geocodedCount: 44,
  lowDetectionPercent: 42.86,
  lowDetectionCount: 33,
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

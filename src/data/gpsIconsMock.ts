export const GPS_SUMMARY_PERIODS = ['Today', 'Yesterday', 'Last 7 days'] as const

export const GPS_ACTIVE_CHART = [
  { name: 'Active', value: 100, color: '#D97706' },
  { name: 'Inactive', value: 0, color: '#3B82F6' },
] as const

export const GPS_INACTIVE_BREAKDOWN = [
  { name: 'GPS Not available', value: 0, color: '#9CA3AF' },
  { name: 'Vehicle Not assigned', value: 0, color: '#B0B0BC' },
  { name: 'Vehicle Wrongly assigned', value: 0, color: '#D1D1D9' },
] as const

export const GPS_FILTER_SOURCES = [
  'All source',
  'Bangalore',
  'Hyderabad',
  'Kanigiri',
  'Porumamilla',
  'Nellore',
] as const

export const GPS_FILTER_DESTINATIONS = [
  'All destination',
  'Bangalore',
  'Hyderabad',
  'Kanigiri',
  'Porumamilla',
  'Nellore',
] as const

export const GPS_STATUS_FILTERS = ['GPS Status(All)', 'Active', 'Inactive'] as const

export type GpsServiceRow = {
  id: string
  vehicleNo: string
  time: string
  route: string
  deviceId: string
  gpsStatus: 'Active' | 'Inactive'
  gpsActivePct: string
}

export const GPS_HISTORY_RANGE_LABEL = 'May 16 - May 22'

export const GPS_HISTORY_DAYS = [
  'May 16',
  'May 17',
  'May 18',
  'May 19',
  'May 20',
  'May 21',
  'May 22',
] as const

export const GPS_TODAY_SERVICES: GpsServiceRow[] = [
  {
    id: '1',
    vehicleNo: 'Not assigned',
    time: '19:45',
    route: 'Bangalore - Porumamilla',
    deviceId: 'Not assigned (-)',
    gpsStatus: 'Active',
    gpsActivePct: '100%',
  },
  {
    id: '2',
    vehicleNo: 'Not assigned',
    time: '19:30',
    route: 'Kanigiri - Bangalore',
    deviceId: 'Not assigned (-)',
    gpsStatus: 'Active',
    gpsActivePct: '100%',
  },
  {
    id: '3',
    vehicleNo: 'Not assigned',
    time: '21:00',
    route: 'Hyderabad - Bangalore',
    deviceId: 'Not assigned (-)',
    gpsStatus: 'Active',
    gpsActivePct: '100%',
  },
  {
    id: '4',
    vehicleNo: 'Not assigned',
    time: '20:15',
    route: 'Nellore - Bangalore',
    deviceId: 'Not assigned (-)',
    gpsStatus: 'Active',
    gpsActivePct: '100%',
  },
  {
    id: '5',
    vehicleNo: 'Not assigned',
    time: '18:45',
    route: 'Bangalore - Hyderabad',
    deviceId: 'Not assigned (-)',
    gpsStatus: 'Active',
    gpsActivePct: '100%',
  },
  {
    id: '6',
    vehicleNo: 'Not assigned',
    time: '22:00',
    route: 'Bangalore - Kanigiri',
    deviceId: 'Not assigned (-)',
    gpsStatus: 'Active',
    gpsActivePct: '100%',
  },
]

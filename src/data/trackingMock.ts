export const ASSIGNMENT_DAY_RANGES = ['7 days', '14 days', '30 days'] as const

export const ASSIGNMENT_LEGEND = [
  { key: 'correct', label: 'Correct assigned', color: '#16A34A' },
  { key: 'gpsNotWorking', label: 'GPS not working', color: '#D97706' },
  { key: 'noGps', label: 'No GPS', color: '#9333EA' },
  { key: 'wrong', label: 'Wrong assigned', color: '#DC2626' },
  { key: 'late', label: 'Late assigned', color: '#3B82F6' },
  { key: 'notAssigned', label: 'Not assigned', color: '#D1D1D9' },
] as const

export const VEHICLE_ASSIGNMENT_DATA = [
  { date: 'May 15', correct: 92, gpsNotWorking: 3, noGps: 2, wrong: 1, late: 1, notAssigned: 1 },
  { date: 'May 16', correct: 94, gpsNotWorking: 2, noGps: 1, wrong: 2, late: 0, notAssigned: 1 },
  { date: 'May 17', correct: 96, gpsNotWorking: 1, noGps: 2, wrong: 0, late: 1, notAssigned: 0 },
  { date: 'May 18', correct: 93, gpsNotWorking: 4, noGps: 1, wrong: 1, late: 0, notAssigned: 1 },
  { date: 'May 19', correct: 95, gpsNotWorking: 2, noGps: 2, wrong: 0, late: 1, notAssigned: 0 },
  { date: 'May 20', correct: 97, gpsNotWorking: 1, noGps: 1, wrong: 1, late: 0, notAssigned: 0 },
  { date: 'May 21', correct: 98, gpsNotWorking: 1, noGps: 0, wrong: 1, late: 0, notAssigned: 0 },
]

export const GEOCODING_ROWS = [
  {
    id: 'boarding',
    label: 'Boarding point',
    left: 0,
    leftPct: 0,
    right: 72,
    rightPct: 100,
    alert: 'Action required! 0 missing geocodes impacting 1038 passengers.',
  },
  {
    id: 'dropping',
    label: 'Dropping point',
    left: 0,
    leftPct: 0,
    right: 77,
    rightPct: 100,
    alert: 'Action required! 0 missing geocodes impacting 0 passengers.',
  },
] as const

export const PUNCTUALITY_STATS = {
  delayedServices: { value: 9, total: 10 },
  delayedDroppingPoints: { value: 164, total: 824 },
  paxAffected: 1083,
} as const

export type UnassignedServiceRow = {
  id: string
  route: string
  serviceCode: string
  startTime: string
  paxAffected: number
}

export const UNASSIGNED_SERVICES_TODAY: UnassignedServiceRow[] = [
  {
    id: '1',
    route: 'Bangalore-Kanigiri',
    serviceCode: 'RNABANGALORE-KANIGIRI-0745PM',
    startTime: '7:45 PM',
    paxAffected: 3,
  },
  {
    id: '2',
    route: 'Hyderabad-Bangalore',
    serviceCode: 'RNAHYDERABAD-BANGALORE-0830PM',
    startTime: '8:30 PM',
    paxAffected: 5,
  },
  {
    id: '3',
    route: 'Chennai-Bangalore',
    serviceCode: 'RNACHENNAI-BANGALORE-0915PM',
    startTime: '9:15 PM',
    paxAffected: 2,
  },
  {
    id: '4',
    route: 'Bangalore-Hyderabad',
    serviceCode: 'RNABANGALORE-HYDERABAD-1010PM',
    startTime: '10:10 PM',
    paxAffected: 4,
  },
  {
    id: '5',
    route: 'Nellore-Bangalore',
    serviceCode: 'RNANELLORE-BANGALORE-1100PM',
    startTime: '11:00 PM',
    paxAffected: 1,
  },
  {
    id: '6',
    route: 'Kadapa-Bangalore',
    serviceCode: 'RNAKADAPA-BANGALORE-1130PM',
    startTime: '11:30 PM',
    paxAffected: 6,
  },
  {
    id: '7',
    route: 'Bangalore-Chennai',
    serviceCode: 'RNABANGALORE-CHENNAI-1205AM',
    startTime: '12:05 AM',
    paxAffected: 2,
  },
  {
    id: '8',
    route: 'Tirupati-Bangalore',
    serviceCode: 'RNATIRUPATI-BANGALORE-1245AM',
    startTime: '12:45 AM',
    paxAffected: 3,
  },
  {
    id: '9',
    route: 'Bangalore-Nellore',
    serviceCode: 'RNABANGALORE-NELLORE-0115AM',
    startTime: '1:15 AM',
    paxAffected: 1,
  },
  {
    id: '10',
    route: 'Bangalore-Kadapa',
    serviceCode: 'RNABANGALORE-KADAPA-0200AM',
    startTime: '2:00 AM',
    paxAffected: 4,
  },
]

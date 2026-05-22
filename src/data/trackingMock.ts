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

export const RNR_TABS = [
  { id: 'ratings', label: 'Ratings & Reviews' },
  { id: 'no-ratings', label: 'No Ratings' },
] as const

export type RnrTabId = (typeof RNR_TABS)[number]['id']

export const OVERALL_AGGREGATE_RATING = 3.95

export const RATING_DATE_RANGES = [
  'May 08 - May 21',
  'Apr 24 - May 07',
  'Apr 10 - Apr 23',
] as const

export const RATING_TREND = [
  { date: '30 Apr', rating: 4.12, fiveStarPct: 11.6 },
  { date: '7 May', rating: 3.78, fiveStarPct: 11.1 },
  { date: '14 May', rating: 4.05, fiveStarPct: 12.4 },
  { date: '21 May', rating: 3.92, fiveStarPct: 10.8 },
] as const

export const RATING_BREAKUP = {
  average: 4.0,
  totalReviews: 155,
  stars: [
    { stars: 5, percent: 52, count: 80 },
    { stars: 4, percent: 21, count: 33 },
    { stars: 3, percent: 11, count: 17 },
    { stars: 2, percent: 3, count: 5 },
    { stars: 1, percent: 13, count: 20 },
  ],
} as const

export const RNR_LOCATIONS = [
  'All',
  'Nellore',
  'Bangalore',
  'Kadapa',
  'Badvel',
  'Hyderabad',
  'Chennai',
  'Vijayawada',
] as const

export const RNR_SORT_OPTIONS = [
  'Sales High',
  'Sales Low',
  'Rating High',
  'Rating Low',
  'Review count',
] as const

export type RatedService = {
  id: string
  time: string
  route: string
  routeCount: number
  busType: string
  rating: number
  reviewCount: number
}

export const RATED_SERVICES: RatedService[] = [
  {
    id: '1',
    time: '22:00',
    route: 'Nellore - Bangalore',
    routeCount: 3,
    busType: 'A/C Seater / Sleeper (2+1)',
    rating: 4.2,
    reviewCount: 908,
  },
  {
    id: '2',
    time: '21:30',
    route: 'Kadapa - Bangalore',
    routeCount: 2,
    busType: 'A/C Sleeper (2+1)',
    rating: 4.1,
    reviewCount: 633,
  },
  {
    id: '3',
    time: '20:45',
    route: 'Badvel - Bangalore',
    routeCount: 4,
    busType: 'Non A/C Seater (2+2)',
    rating: 3.8,
    reviewCount: 412,
  },
  {
    id: '4',
    time: '19:15',
    route: 'Bangalore - Nellore',
    routeCount: 2,
    busType: 'Volvo A/C Sleeper (2+1)',
    rating: 4.3,
    reviewCount: 387,
  },
  {
    id: '5',
    time: '18:30',
    route: 'Hyderabad - Bangalore',
    routeCount: 5,
    busType: 'A/C Seater / Sleeper (2+1)',
    rating: 3.6,
    reviewCount: 298,
  },
  {
    id: '6',
    time: '17:00',
    route: 'Vijayawada - Bangalore',
    routeCount: 3,
    busType: 'A/C Sleeper (2+1)',
    rating: 4.0,
    reviewCount: 256,
  },
  {
    id: '7',
    time: '23:15',
    route: 'Bangalore - Kadapa',
    routeCount: 1,
    busType: 'A/C Seater (2+2)',
    rating: 3.7,
    reviewCount: 189,
  },
  {
    id: '8',
    time: '16:45',
    route: 'Chennai - Bangalore',
    routeCount: 6,
    busType: 'Volvo Multi-Axle A/C Sleeper',
    rating: 4.4,
    reviewCount: 521,
  },
  {
    id: '9',
    time: '15:30',
    route: 'Bangalore - Hyderabad',
    routeCount: 4,
    busType: 'A/C Seater / Sleeper (2+1)',
    rating: 3.9,
    reviewCount: 174,
  },
  {
    id: '10',
    time: '14:00',
    route: 'Nellore - Chennai',
    routeCount: 2,
    busType: 'Non A/C Seater (2+2)',
    rating: 3.5,
    reviewCount: 92,
  },
]

export function ratingTone(rating: number): 'good' | 'average' {
  return rating >= 4 ? 'good' : 'average'
}

export const UNRATED_PASSENGERS_TOTAL = 862

export const NO_RATINGS_DATE_RANGES = [
  '15 May - 21 May',
  '8 May - 14 May',
  '1 May - 7 May',
] as const

export const RNR_SERVICE_FILTERS = [
  'All',
  'A/C Seater / Sleeper (2+1)',
  'A/C Sleeper (2+1)',
  'Non A/C Seater (2+2)',
  'Volvo A/C Sleeper (2+1)',
] as const

export type UnratedPassenger = {
  id: string
  name: string
  phone: string
  route: string
  pnr: string
  service: string
  travelDate: string
  travelTimestamp: number
  notificationSent: boolean
  remarks?: string
}

export const UNRATED_PASSENGERS: UnratedPassenger[] = [
  {
    id: '1',
    name: 'Tejasri',
    phone: '+91 98765 43210',
    route: 'Bangalore - Nellore',
    pnr: '482916',
    service: 'A/C Seater / Sleeper (2+1)',
    travelDate: 'May 21, 2026 - 11:00 PM',
    travelTimestamp: new Date('2026-05-21T23:00:00').getTime(),
    notificationSent: true,
  },
  {
    id: '2',
    name: 'Ravi Kumar',
    phone: '+91 91234 56789',
    route: 'Nellore - Bangalore',
    pnr: '591304',
    service: 'A/C Sleeper (2+1)',
    travelDate: 'May 21, 2026 - 9:30 PM',
    travelTimestamp: new Date('2026-05-21T21:30:00').getTime(),
    notificationSent: true,
  },
  {
    id: '3',
    name: 'Priya Sharma',
    phone: '+91 99887 76655',
    route: 'Kadapa - Bangalore',
    pnr: '704821',
    service: 'Non A/C Seater (2+2)',
    travelDate: 'May 20, 2026 - 10:15 PM',
    travelTimestamp: new Date('2026-05-20T22:15:00').getTime(),
    notificationSent: true,
  },
  {
    id: '4',
    name: 'Anil Reddy',
    phone: '+91 87654 32109',
    route: 'Badvel - Bangalore',
    pnr: '338472',
    service: 'A/C Seater / Sleeper (2+1)',
    travelDate: 'May 20, 2026 - 8:00 PM',
    travelTimestamp: new Date('2026-05-20T20:00:00').getTime(),
    notificationSent: true,
  },
  {
    id: '5',
    name: 'Sneha Patel',
    phone: '+91 93456 78901',
    route: 'Bangalore - Hyderabad',
    pnr: '629105',
    service: 'Volvo A/C Sleeper (2+1)',
    travelDate: 'May 19, 2026 - 11:45 PM',
    travelTimestamp: new Date('2026-05-19T23:45:00').getTime(),
    notificationSent: true,
  },
  {
    id: '6',
    name: 'Karthik Naidu',
    phone: '+91 90123 45678',
    route: 'Hyderabad - Bangalore',
    pnr: '815203',
    service: 'A/C Sleeper (2+1)',
    travelDate: 'May 19, 2026 - 7:30 PM',
    travelTimestamp: new Date('2026-05-19T19:30:00').getTime(),
    notificationSent: true,
  },
  {
    id: '7',
    name: 'Lakshmi Devi',
    phone: '+91 88990 11223',
    route: 'Vijayawada - Bangalore',
    pnr: '447891',
    service: 'A/C Seater / Sleeper (2+1)',
    travelDate: 'May 18, 2026 - 10:00 PM',
    travelTimestamp: new Date('2026-05-18T22:00:00').getTime(),
    notificationSent: true,
  },
  {
    id: '8',
    name: 'Mohammed Ali',
    phone: '+91 96789 01234',
    route: 'Chennai - Bangalore',
    pnr: '552018',
    service: 'Volvo A/C Sleeper (2+1)',
    travelDate: 'May 18, 2026 - 6:15 PM',
    travelTimestamp: new Date('2026-05-18T18:15:00').getTime(),
    notificationSent: true,
  },
  {
    id: '9',
    name: 'Divya Menon',
    phone: '+91 94567 89012',
    route: 'Bangalore - Kadapa',
    pnr: '903416',
    service: 'Non A/C Seater (2+2)',
    travelDate: 'May 17, 2026 - 9:00 PM',
    travelTimestamp: new Date('2026-05-17T21:00:00').getTime(),
    notificationSent: true,
  },
  {
    id: '10',
    name: 'Venkat Rao',
    phone: '+91 92345 67890',
    route: 'Bangalore - Nellore',
    pnr: '271548',
    service: 'A/C Seater / Sleeper (2+1)',
    travelDate: 'May 17, 2026 - 11:30 PM',
    travelTimestamp: new Date('2026-05-17T23:30:00').getTime(),
    notificationSent: true,
  },
]

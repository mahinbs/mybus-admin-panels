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

export function getRatedServiceById(id: string) {
  return RATED_SERVICES.find((service) => service.id === id)
}

export type ServiceRatingBreakup = {
  average: number
  totalReviews: number
  stars: { stars: number; percent: number; count: number }[]
}

export function getServiceRatingBreakup(service: RatedService): ServiceRatingBreakup {
  const totalReviews = Math.min(service.reviewCount, 134)
  const distributions: Record<string, ServiceRatingBreakup['stars']> = {
    low: [
      { stars: 5, percent: 41, count: 55 },
      { stars: 4, percent: 18, count: 24 },
      { stars: 3, percent: 12, count: 16 },
      { stars: 2, percent: 5, count: 7 },
      { stars: 1, percent: 24, count: 32 },
    ],
    mid: [
      { stars: 5, percent: 48, count: 65 },
      { stars: 4, percent: 22, count: 30 },
      { stars: 3, percent: 14, count: 19 },
      { stars: 2, percent: 6, count: 8 },
      { stars: 1, percent: 10, count: 12 },
    ],
    high: [
      { stars: 5, percent: 58, count: 78 },
      { stars: 4, percent: 24, count: 32 },
      { stars: 3, percent: 10, count: 14 },
      { stars: 2, percent: 4, count: 5 },
      { stars: 1, percent: 4, count: 5 },
    ],
  }

  const stars =
    service.rating >= 4.1
      ? distributions.high
      : service.rating >= 3.8
        ? distributions.mid
        : distributions.low

  return {
    average: service.rating,
    totalReviews,
    stars,
  }
}

export const SERVICE_ROUTE_FILTERS = ['All routes'] as const

export function getServiceRouteFilters(service: RatedService) {
  return ['All routes', service.route, ...Array.from({ length: service.routeCount - 1 }, (_, i) => `${service.route} (${i + 2})`)]
}

export const SERVICE_REVIEW_STATUS_FILTERS = ['All', 'Not replied', 'Replied'] as const
export const SERVICE_RATING_FILTERS = ['All', '5', '4', '3', '2', '1'] as const
export const SERVICE_REVIEW_DATE_RANGES = ['16 May - 23 May', '9 May - 15 May', '2 May - 8 May'] as const

export type ServiceReview = {
  id: string
  passengerName: string
  phone: string
  sourceDestination: string
  pnr: string
  travelDate: string
  rating: number
  status: 'Not replied' | 'Replied'
}

const REVIEW_TEMPLATES: Omit<ServiceReview, 'id' | 'sourceDestination'>[] = [
  {
    passengerName: 'pradeep',
    phone: '919392897661',
    pnr: '589418',
    travelDate: 'May 21, 2026, 09:20 PM',
    rating: 3,
    status: 'Not replied',
  },
  {
    passengerName: 'Ravi Kumar',
    phone: '919876543210',
    pnr: '482916',
    travelDate: 'May 20, 2026, 10:15 PM',
    rating: 1,
    status: 'Not replied',
  },
  {
    passengerName: 'Priya Sharma',
    phone: '919988776655',
    pnr: '591304',
    travelDate: 'May 19, 2026, 08:45 PM',
    rating: 5,
    status: 'Replied',
  },
  {
    passengerName: 'Anil Reddy',
    phone: '918765432109',
    pnr: '704821',
    travelDate: 'May 18, 2026, 11:00 PM',
    rating: 4,
    status: 'Not replied',
  },
  {
    passengerName: 'Sneha Patel',
    phone: '919345678901',
    pnr: '338472',
    travelDate: 'May 17, 2026, 07:30 PM',
    rating: 2,
    status: 'Not replied',
  },
  {
    passengerName: 'Karthik Naidu',
    phone: '919012345678',
    pnr: '629105',
    travelDate: 'May 16, 2026, 09:50 PM',
    rating: 5,
    status: 'Not replied',
  },
  {
    passengerName: 'Lakshmi Devi',
    phone: '918899011223',
    pnr: '815203',
    travelDate: 'May 16, 2026, 06:20 PM',
    rating: 3,
    status: 'Replied',
  },
  {
    passengerName: 'Mohammed Ali',
    phone: '919678901234',
    pnr: '447891',
    travelDate: 'May 15, 2026, 10:40 PM',
    rating: 4,
    status: 'Not replied',
  },
  {
    passengerName: 'Divya Menon',
    phone: '919456789012',
    pnr: '552018',
    travelDate: 'May 15, 2026, 08:10 PM',
    rating: 1,
    status: 'Not replied',
  },
  {
    passengerName: 'Venkat Rao',
    phone: '919234567890',
    pnr: '903416',
    travelDate: 'May 14, 2026, 11:25 PM',
    rating: 5,
    status: 'Not replied',
  },
  {
    passengerName: 'Tejasri',
    phone: '919876543211',
    pnr: '271548',
    travelDate: 'May 14, 2026, 09:00 PM',
    rating: 2,
    status: 'Not replied',
  },
  {
    passengerName: 'Suresh Babu',
    phone: '919112233445',
    pnr: '618204',
    travelDate: 'May 13, 2026, 07:15 PM',
    rating: 3,
    status: 'Not replied',
  },
  {
    passengerName: 'Meena Kumari',
    phone: '919223344556',
    pnr: '739501',
    travelDate: 'May 12, 2026, 10:05 PM',
    rating: 4,
    status: 'Replied',
  },
  {
    passengerName: 'Arjun Singh',
    phone: '919334455667',
    pnr: '840612',
    travelDate: 'May 11, 2026, 08:55 PM',
    rating: 5,
    status: 'Not replied',
  },
]

export function getServiceReviews(service: RatedService): ServiceReview[] {
  const [source, destination] = service.route.split(' - ')
  return REVIEW_TEMPLATES.map((review, index) => ({
    ...review,
    id: `${service.id}-${index + 1}`,
    sourceDestination:
      index % 3 === 0
        ? `${source} - ${destination}`
        : index % 3 === 1
          ? `${source?.split(' ')[0] ?? source} - ${destination}`
          : `${destination} - ${source}`,
  }))
}

export type ReviewDetail = {
  review: ServiceReview
  service: RatedService
  timeOfRating: string
  boardingPoint: string
  droppingPoint: string
  totalFare: string
  totalSeat: string
  departureTime: string
  busNumber: string
  staffName: string
  staffContact: string
  experienceTags: string[]
  comment: string
  challengesRemaining: number
  amenities: string[]
  cancellationRows: { time: string; charge: string }[]
  cancellationNotes: string[]
}

const REVIEW_COMMENTS: Record<number, string> = {
  1: 'Very poor experience. Bus was late and staff was rude.',
  2: 'Seats were uncomfortable and the bus smelled bad.',
  3: 'Average trip. Could improve punctuality.',
  4: 'Driver slow.',
  5: 'Excellent service and comfortable journey.',
}

const CANCELLATION_ROWS = [
  { time: 'Before 14th May 08:00 PM', charge: '₹102 (20%)' },
  { time: 'Before 13th May 08:00 PM', charge: '₹255 (50%)' },
  { time: 'Before 12th May 08:00 PM', charge: '₹510 (100%)' },
] as const

const CANCELLATION_NOTES = [
  'Cancellation charges are calculated on the base fare.',
  'Partial cancellation is allowed for multi-seat bookings.',
  'Refund will be processed within 5-7 working days.',
  'No cancellation charges apply for operator-initiated cancellations.',
] as const

export function getServiceReviewById(serviceId: string, reviewId: string): ReviewDetail | null {
  const service = getRatedServiceById(serviceId)
  if (!service) return null

  const review = getServiceReviews(service).find((item) => item.id === reviewId)
  if (!review) return null

  const [source, destination] = service.route.split(' - ')
  const experienceTags =
    review.rating <= 4 ? ['Staff behavior', 'Cleanliness', 'Other'] : ['Punctuality', 'Comfort']

  return {
    review,
    service,
    timeOfRating: 'May 22, 2026, 08:04 AM',
    boardingPoint: `${source?.split(' ')[0] ?? source} - Main Complex`,
    droppingPoint: destination?.includes('Hyderabad') ? 'Shamshabad' : `${destination} Central`,
    totalFare: '₹535.5',
    totalSeat: '1 (R5)',
    departureTime: review.travelDate.replace('09:20 PM', '08:00 PM'),
    busNumber: 'AR01S0268',
    staffName: 'Vijay K',
    staffContact: '919876543210',
    experienceTags,
    comment: REVIEW_COMMENTS[review.rating] ?? 'No additional comments.',
    challengesRemaining: 20,
    amenities: [
      'Water Bottle',
      'Snacks',
      'Charging Point',
      'Reading Light',
      'Pillow',
      'CCTV',
      'Bed Sheet',
    ],
    cancellationRows: [...CANCELLATION_ROWS],
    cancellationNotes: [...CANCELLATION_NOTES],
  }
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

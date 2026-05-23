export const SUMMARY_PERIOD_OPTIONS = ['7 Days', '30 Days', '90 Days'] as const

export type RecommendedDeal = {
  id: string
  time: string
  route: string
  rating: number
  busType: string
  offerStarts: string
  occupancyLessThan: string
  discount: string
  rankBoost: string
}

export const RECOMMENDED_DEALS: RecommendedDeal[] = [
  {
    id: '1',
    time: '11:00 PM',
    route: 'Bangalore - Nellore',
    rating: 4.1,
    busType: 'A/C Seater / Sleeper (2+1)',
    offerStarts: '6 hr',
    occupancyLessThan: '83%',
    discount: '10%',
    rankBoost: 'Up to 34 ranks',
  },
  {
    id: '2',
    time: '11:00 PM',
    route: 'Chennai - Coimbatore',
    rating: 4.2,
    busType: 'Non A/C Sleeper (2+1)',
    offerStarts: '6 hr',
    occupancyLessThan: '49%',
    discount: '10%',
    rankBoost: 'Up to 26 ranks',
  },
  {
    id: '3',
    time: '11:45 PM',
    route: 'Bangalore - Anantapur',
    rating: 4.0,
    busType: 'A/C Seater / Sleeper (2+1)',
    offerStarts: '6 hr',
    occupancyLessThan: '80%',
    discount: '10%',
    rankBoost: 'Up to 25 ranks',
  },
  {
    id: '4',
    time: '11:55 PM',
    route: 'Bangalore - Chittoor',
    rating: 4.3,
    busType: 'A/C Seater / Sleeper (2+1)',
    offerStarts: '6 hr',
    occupancyLessThan: '75%',
    discount: '10%',
    rankBoost: 'Up to 22 ranks',
  },
  {
    id: '5',
    time: '11:55 PM',
    route: 'Chennai - Nellore',
    rating: 4.1,
    busType: 'Non A/C Sleeper (2+1)',
    offerStarts: '6 hr',
    occupancyLessThan: '68%',
    discount: '10%',
    rankBoost: 'Up to 20 ranks',
  },
  {
    id: '6',
    time: '10:30 PM',
    route: 'Hyderabad - Vijayawada',
    rating: 4.0,
    busType: 'A/C Seater / Sleeper (2+1)',
    offerStarts: '8 hr',
    occupancyLessThan: '72%',
    discount: '12%',
    rankBoost: 'Up to 18 ranks',
  },
  {
    id: '7',
    time: '09:15 PM',
    route: 'Bangalore - Chennai',
    rating: 4.4,
    busType: 'Volvo A/C Sleeper (2+1)',
    offerStarts: '6 hr',
    occupancyLessThan: '65%',
    discount: '10%',
    rankBoost: 'Up to 17 ranks',
  },
  {
    id: '8',
    time: '10:45 PM',
    route: 'Coimbatore - Bangalore',
    rating: 4.2,
    busType: 'Non A/C Seater / Sleeper (2+1)',
    offerStarts: '6 hr',
    occupancyLessThan: '58%',
    discount: '10%',
    rankBoost: 'Up to 15 ranks',
  },
]

export const RECOMMENDED_DEALS_PREVIEW_COUNT = 5

export const DEAL_TABS = [
  { id: 'performance', label: 'PERFORMANCE' },
  { id: 'create', label: 'Create new' },
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'routes', label: 'Route list' },
] as const

export type CampaignType = {
  id: string
  title: string
  description: string
  icon: 'clock' | 'alarm' | 'seat' | 'hourglass' | 'return' | 'pencil' | 'group'
  loggedInOnly?: boolean
}

export const CAMPAIGN_TYPES: CampaignType[] = [
  {
    id: 'last-minute',
    title: 'Last Minute',
    description:
      'Enables you to increase last minute occupancy especially in low demand days.',
    icon: 'clock',
  },
  {
    id: 'early-bird',
    title: 'Early Bird',
    description: 'Enables you to fill buses earlier & plan operations better.',
    icon: 'alarm',
  },
  {
    id: 'seat-level',
    title: 'Seat Level',
    description:
      'Create regular MY deals with an option to choose specific seats for the offer.',
    icon: 'seat',
  },
  {
    id: 'first-booking',
    title: 'First Booking',
    description:
      'Helps you attract new users who have not booked with you on MY BUS in past 1 year.',
    icon: 'hourglass',
    loggedInOnly: true,
  },
  {
    id: 'return-trip',
    title: 'Return Trip',
    description:
      'This offer will persuade user who selected your service to travel onward to book return trip as well.',
    icon: 'return',
    loggedInOnly: true,
  },
  {
    id: 'customized',
    title: 'Customized',
    description:
      'Create regular MY deals with an option to choose specific routes for the offer.',
    icon: 'pencil',
  },
  {
    id: 'group-deal',
    title: 'Group Deal',
    description: 'Helps you attract group and family travellers.',
    icon: 'group',
  },
]

export type RecommendedService = {
  id: string
  time: string
  route: string
  seatsSold: number
  totalSeats: number
}

export const RECOMMENDED_SERVICES: RecommendedService[] = [
  { id: '1', time: '10:00 PM', route: 'Nellore - Bangalore', seatsSold: 2, totalSeats: 48 },
  { id: '2', time: '10:15 PM', route: 'Bangalore - Nellore', seatsSold: 5, totalSeats: 40 },
  { id: '3', time: '10:30 PM', route: 'Chennai - Coimbatore', seatsSold: 3, totalSeats: 36 },
  { id: '4', time: '11:00 PM', route: 'Hyderabad - Vijayawada', seatsSold: 8, totalSeats: 45 },
]

export const OFFER_TYPE_FILTERS = [
  'All',
  'Early Bird',
  'Last Minutes',
  'First Time',
  'Customized',
  'Seat Level',
  'Return Trip',
  'Group Deal',
  'Discover Bharat Sale',
] as const

export const OFFER_STATUS_FILTERS = [
  'All',
  'Active',
  'Inactive',
  'On Hold',
  'Expired',
] as const

export type OngoingOffer = {
  id: string
  discount: string
  offerName: string
  campaignCode: string
  offerType: string
  durationDays: number
  dateRange: string
  routeCount: number
  route: string
  serviceCount: number
  serviceDetail: string
  statusOn: boolean
}

export const ONGOING_OFFERS: OngoingOffer[] = [
  {
    id: '1',
    discount: '10% OFF',
    offerName: 'First Booking',
    campaignCode: 'MUL_309ce58f',
    offerType: 'First Time',
    durationDays: 367,
    dateRange: '22 May 2025 - 22 May 2026',
    routeCount: 1,
    route: 'Kanigiri - Bangalore',
    serviceCount: 1,
    serviceDetail: '07:45 PM NON A/C Seater / Sleeper (2+1)',
    statusOn: false,
  },
  {
    id: '2',
    discount: '15% OFF',
    offerName: 'Early Bird',
    campaignCode: 'MUL_a82bd41c',
    offerType: 'Early Bird',
    durationDays: 90,
    dateRange: '01 Mar 2026 - 29 May 2026',
    routeCount: 2,
    route: 'Bangalore - Hyderabad',
    serviceCount: 3,
    serviceDetail: '09:30 PM A/C Sleeper (2+1)',
    statusOn: true,
  },
  {
    id: '3',
    discount: '10% OFF',
    offerName: 'Last Minute',
    campaignCode: 'MUL_f19ac204',
    offerType: 'Last Minutes',
    durationDays: 30,
    dateRange: '22 Apr 2026 - 22 May 2026',
    routeCount: 1,
    route: 'Chennai - Coimbatore',
    serviceCount: 2,
    serviceDetail: '11:00 PM Non A/C Sleeper',
    statusOn: false,
  },
]

export type RouteListItem = {
  id: string
  route: string
  listName: string
}

export const ROUTE_LISTS: RouteListItem[] = [
  { id: 'list-1', listName: 'bangalore to Nellore', route: 'Bangalore - Nellore' },
]

export const AVAILABLE_ROUTES = [
  { id: 'r1', route: 'Bangalore - Nellore' },
  { id: 'r2', route: 'Nellore - Bangalore' },
] as const

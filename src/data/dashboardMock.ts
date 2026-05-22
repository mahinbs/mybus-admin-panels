export const SORT_OPTIONS = [
  'Low occupancy',
  'High occupancy',
  'Low rating',
  'High rating',
  'Departure',
] as const

export const LOCATIONS = [
  'All',
  'Varikuntapadu',
  'Kanigiri',
  'Guntur (Andhra Pradesh)',
  'Khajipeta',
  'Vijayawada',
  'Rayachoti',
  'Hyderabad',
  'Bangalore',
] as const

export const BUS_TYPES = ['All', 'A/C Sleeper', 'Non A/C Seater', 'Volvo A/C Sleeper'] as const

export const SERVICE_FILTERS = ['All', 'Active', 'Inactive', 'Low occupancy'] as const

export const SERVICES = [
  {
    id: '1',
    time: '18 - 8:00 PM',
    route: 'Rayachoti - Hyderabad',
    occupancy: 51,
    level: 'Medium' as const,
    busType: 'Non A/C Seater / Sleeper',
    rating: 4.1,
    ratingsCount: 340,
    seaterPrice: '₹1,200 - ₹1,500',
    sleeperPrice: '₹1,500 - ₹1,800',
    srpRank: 'Medium',
  },
  {
    id: '2',
    time: '18 - 8:00 PM',
    route: 'Hyderabad - Rayachoti',
    occupancy: 45,
    level: 'Medium' as const,
    busType: 'A/C Sleeper',
    rating: 4.0,
    ratingsCount: 210,
    seaterPrice: '₹1,100 - ₹1,400',
    sleeperPrice: '₹1,400 - ₹1,700',
    srpRank: 'Medium',
  },
  {
    id: '3',
    time: '18 - 8:00 PM',
    route: 'Hyderabad - Bangalore',
    occupancy: 32,
    level: 'Low' as const,
    busType: 'Volvo A/C Sleeper',
    rating: 4.3,
    ratingsCount: 520,
    seaterPrice: '₹1,800 - ₹2,200',
    sleeperPrice: '₹2,200 - ₹2,800',
    srpRank: 'Low',
  },
  {
    id: '4',
    time: '18 - 8:00 PM',
    route: 'Bangalore - Hyderabad',
    occupancy: 68,
    level: 'High' as const,
    busType: 'Volvo A/C Sleeper',
    rating: 4.5,
    ratingsCount: 890,
    seaterPrice: '₹1,900 - ₹2,300',
    sleeperPrice: '₹2,300 - ₹2,900',
    srpRank: 'High',
  },
]

export const GMV_DATA = [
  { period: '19 Apr - 25 Apr', gmv: 597757, label: '₹5,97,757' },
  { period: '26 Apr - 2 May', gmv: 823412, label: '₹8,23,412' },
  { period: '3 May - 9 May', gmv: 1235391, label: '₹12,35,391' },
  { period: '10 May - 16 May', gmv: 1735391, label: '₹17,35,391' },
]

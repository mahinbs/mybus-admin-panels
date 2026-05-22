export const AMENITIES_TABS = [
  { id: 'bus-type', label: 'Bus Type Level' },
  { id: 'service', label: 'Service Level' },
  { id: 'disabled', label: 'Disabled Amenities' },
] as const

export type AmenitiesTabId = (typeof AMENITIES_TABS)[number]['id']

export const AMENITY_BUS_TYPES = [
  'Non A/C Seater / Sleeper (2+1)',
  'NON A/C Seater/ Sleeper (2+1)',
  'A/C Sleeper (2+1)',
  'A/C Seater / Sleeper (2+1)',
  'NON A/C Sleeper (2+1)',
] as const

export const AMENITY_FILTER_BUS_TYPES = [
  'All bus type',
  ...AMENITY_BUS_TYPES,
] as const

export type AmenityItem = {
  id: string
  label: string
}

export const AMENITY_ITEMS: AmenityItem[] = [
  { id: 'water', label: 'Water Bottle' },
  { id: 'wifi', label: 'WIFI' },
  { id: 'charging', label: 'Charging Point' },
  { id: 'blankets', label: 'Blankets' },
  { id: 'reading', label: 'Reading Light' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'pillow', label: 'Pillow' },
  { id: 'ptv', label: 'Personal TV' },
  { id: 'cctv', label: 'CCTV' },
  { id: 'toilet', label: 'Toilet' },
  { id: 'bedsheet', label: 'Bed Sheet' },
  { id: 'lounge', label: 'Waiting lounge' },
  { id: 'atm', label: 'ATM' },
  { id: 'meal', label: 'Free meal' },
  { id: 'purifier', label: 'Air Purifier' },
  { id: 'airport', label: 'Direct stop at airport' },
]

/** Default enabled amenities for Non A/C Seater / Sleeper (2+1) — left column editable */
export const DEFAULT_BUS_TYPE_AMENITIES: Record<string, string[]> = {
  'Non A/C Seater / Sleeper (2+1)': ['water', 'charging', 'reading', 'pillow', 'cctv'],
  'NON A/C Seater/ Sleeper (2+1)': ['water', 'charging', 'reading', 'pillow', 'cctv'],
  'A/C Sleeper (2+1)': ['water', 'charging', 'blankets', 'pillow', 'cctv', 'wifi'],
  'A/C Seater / Sleeper (2+1)': ['water', 'charging'],
  'NON A/C Sleeper (2+1)': ['water', 'pillow', 'cctv'],
}

/** Platform defaults shown in read-only right column */
export const PLATFORM_DEFAULT_AMENITIES: Record<string, string[]> = {
  'Non A/C Seater / Sleeper (2+1)': ['water', 'charging', 'reading', 'pillow', 'cctv'],
  'NON A/C Seater/ Sleeper (2+1)': ['water', 'charging', 'reading'],
  'A/C Sleeper (2+1)': ['water', 'charging', 'blankets', 'pillow'],
  'A/C Seater / Sleeper (2+1)': ['water'],
  'NON A/C Sleeper (2+1)': ['water', 'pillow'],
}

export type AmenityServiceRow = {
  id: string
  time: string
  route: string
  busType: string
  source: string
  destination: string
  enabledIds: string[]
}

export const AMENITY_SERVICES: AmenityServiceRow[] = [
  {
    id: 'as1',
    time: '07:30 PM',
    route: 'Bangalore - Kanigiri',
    busType: 'Non A/C Seater / Sleeper (2+1)',
    source: 'Bangalore',
    destination: 'Kanigiri',
    enabledIds: ['water', 'charging', 'reading', 'pillow', 'cctv'],
  },
  {
    id: 'as2',
    time: '08:15 PM',
    route: 'Bangalore - Kanigiri',
    busType: 'A/C Sleeper (2+1)',
    source: 'Bangalore',
    destination: 'Kanigiri',
    enabledIds: ['water', 'charging', 'blankets', 'pillow', 'cctv', 'wifi'],
  },
  {
    id: 'as3',
    time: '08:00 PM',
    route: 'Kanigiri - Bangalore',
    busType: 'NON A/C Seater/ Sleeper (2+1)',
    source: 'Kanigiri',
    destination: 'Bangalore',
    enabledIds: ['water', 'charging', 'reading', 'pillow', 'cctv'],
  },
]

export function findAmenityServices(
  source: string,
  destination: string,
  busTypeFilter: string,
): AmenityServiceRow[] {
  const src = source.trim().toLowerCase()
  const dest = destination.trim().toLowerCase()
  if (!src || !dest) return []

  let list = AMENITY_SERVICES.filter(
    (s) =>
      (s.source.toLowerCase().includes(src) || src.includes(s.source.toLowerCase())) &&
      (s.destination.toLowerCase().includes(dest) ||
        dest.includes(s.destination.toLowerCase())),
  )

  if (busTypeFilter !== 'All bus type') {
    list = list.filter((s) => s.busType === busTypeFilter)
  }

  return list
}

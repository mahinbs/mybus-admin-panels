export const SEATSELLER_FEATURES = [
  {
    id: 'super-agents',
    title: 'Mark your direct agents as super agents',
    description:
      'Set a default commission for all agents as per the B2C structure & increase commissions for direct agents.',
    icon: 'super',
  },
  {
    id: 'commission',
    title: 'Pass 100% commission',
    description:
      'Full commission you set goes directly to agents, no per-booking cuts by the platform.',
    icon: 'commission',
  },
  {
    id: 'visibility',
    title: 'Better visibility, more bookings',
    description:
      'Higher visibility of your buses to super agents on SeatSeller platform, driving more bookings.',
    icon: 'visibility',
  },
  {
    id: 'analytics',
    title: 'Real time analytics',
    description:
      'Track agent bookings while reducing manpower and credit recovery costs.',
    icon: 'analytics',
  },
] as const

export type SeatSellerFeatureIcon = (typeof SEATSELLER_FEATURES)[number]['icon']

export const SEATSELLER_BENEFITS = [
  'Save on manpower costs',
  'Instant credit recovery',
] as const

export const SEATSELLER_PRICING = {
  feePercent: '2.5%',
  note: '(+ GST) per billing cycle of agent ticket sales.',
  badge: 'Zero offline hassle!',
} as const

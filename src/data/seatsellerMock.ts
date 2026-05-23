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

export const SEATSELLER_TERMS = [
  'By enabling the SeatSeller Travel Agents program, you authorize MY BUS to mark selected direct agents as super agents on the SeatSeller platform.',
  'You agree to set and maintain commission structures as per your B2C pricing policy. Full commission configured by you will be passed to agents without per-booking platform deductions beyond the program fee.',
  `A program fee of ${SEATSELLER_PRICING.feePercent} ${SEATSELLER_PRICING.note} will apply once the program is active.`,
  'You are responsible for agent onboarding, credit limits, and settlement with your travel agents. MY BUS provides visibility and analytics but does not guarantee booking volumes.',
  'Commission and agent settings can be updated from your admin panel. Changes may take up to 24 hours to reflect on the SeatSeller platform.',
  'You may disable the program with 7 days written notice. Outstanding billing for the current cycle remains payable.',
  'MY BUS may suspend the program for policy violations, fraudulent activity, or non-payment of applicable fees.',
  'These terms are in addition to your existing operator agreement with MY BUS. In case of conflict, the operator agreement prevails unless explicitly stated otherwise.',
] as const

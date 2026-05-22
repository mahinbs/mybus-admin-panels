export const SUPER_ADMIN_STATS = [
  {
    id: 'operators',
    label: 'Active operators',
    value: '48',
    change: '+4 this month',
    tone: 'primary' as const,
  },
  {
    id: 'pending',
    label: 'Pending approval',
    value: '3',
    change: 'Action required',
    tone: 'warning' as const,
  },
  {
    id: 'bookings',
    label: 'Platform bookings (today)',
    value: '1,284',
    change: '+12% vs yesterday',
    tone: 'success' as const,
  },
  {
    id: 'revenue',
    label: 'Gross revenue (MTD)',
    value: '₹2.4 Cr',
    change: '+8.2% vs last month',
    tone: 'primary' as const,
  },
]

export const RECENT_OPERATORS = [
  {
    id: '23754',
    name: 'Sri Vinayaka Travels',
    state: 'Karnataka',
    status: 'Active',
    joined: '12 May 2026',
  },
  {
    id: '23712',
    name: 'Express Bus Lines',
    state: 'Tamil Nadu',
    status: 'Active',
    joined: '10 May 2026',
  },
  {
    id: '23698',
    name: 'Royal Travels',
    state: 'Andhra Pradesh',
    status: 'Pending',
    joined: '09 May 2026',
  },
]

export const PLATFORM_ALERTS = [
  {
    id: '1',
    message: '3 operator registrations awaiting approval',
    action: 'Review pending',
    to: '/super-admin/operators/pending',
  },
  {
    id: '2',
    message: '12 agreements expiring within 30 days',
    action: 'View agreements',
    to: '/super-admin/agreements',
  },
]

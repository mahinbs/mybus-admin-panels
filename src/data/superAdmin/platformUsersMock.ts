export type PlatformUser = {
  id: string
  name: string
  email: string
  role: 'super_admin' | 'support' | 'finance'
  lastLogin: string
  active: boolean
}

export const PLATFORM_USERS: PlatformUser[] = [
  {
    id: '1',
    name: 'Platform Admin',
    email: 'admin@mybus.in',
    role: 'super_admin',
    lastLogin: '22 May 2026, 5:40 PM',
    active: true,
  },
  {
    id: '2',
    name: 'Support Lead',
    email: 'support@mybus.in',
    role: 'support',
    lastLogin: '22 May 2026, 2:15 PM',
    active: true,
  },
  {
    id: '3',
    name: 'Finance Ops',
    email: 'finance@mybus.in',
    role: 'finance',
    lastLogin: '21 May 2026, 6:00 PM',
    active: true,
  },
]

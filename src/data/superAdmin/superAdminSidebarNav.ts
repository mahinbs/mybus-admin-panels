import type { LucideIcon } from 'lucide-react'
import {
  AlertCircle,
  Building2,
  FileText,
  LayoutDashboard,
  ScrollText,
  Settings,
  Shield,
  Users,
  BarChart3,
} from 'lucide-react'

export type SuperNavChild = {
  id: string
  label: string
  to: string
  badge?: 'New' | number
}

export type SuperNavSection = {
  id: string
  label: string
  icon: LucideIcon
  to?: string
  children?: SuperNavChild[]
  flat?: boolean
  badge?: 'New' | number
}

export const SUPER_ADMIN_BASE = '/super-admin'

export const SUPER_ADMIN_SIDEBAR_NAV: SuperNavSection[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    to: `${SUPER_ADMIN_BASE}/dashboard`,
  },
  {
    id: 'operators',
    label: 'Operators',
    icon: Building2,
    children: [
      { id: 'all-operators', label: 'All Operators', to: `${SUPER_ADMIN_BASE}/operators` },
      {
        id: 'pending-operators',
        label: 'Pending Approval',
        to: `${SUPER_ADMIN_BASE}/operators/pending`,
        badge: 3,
      },
    ],
  },
  {
    id: 'agreements',
    label: 'Agreements',
    icon: FileText,
    to: `${SUPER_ADMIN_BASE}/agreements`,
  },
  {
    id: 'platform-users',
    label: 'Platform Users',
    icon: Users,
    to: `${SUPER_ADMIN_BASE}/platform-users`,
  },
  {
    id: 'complaints',
    label: 'Complaints',
    icon: AlertCircle,
    to: `${SUPER_ADMIN_BASE}/complaints`,
    badge: 'New',
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    children: [
      { id: 'revenue', label: 'Revenue', to: `${SUPER_ADMIN_BASE}/reports/revenue` },
      { id: 'bookings', label: 'Bookings', to: `${SUPER_ADMIN_BASE}/reports/bookings` },
    ],
  },
  {
    id: 'settings',
    label: 'Platform Settings',
    icon: Settings,
    to: `${SUPER_ADMIN_BASE}/settings`,
    flat: true,
  },
  {
    id: 'audit',
    label: 'Audit Logs',
    icon: ScrollText,
    to: `${SUPER_ADMIN_BASE}/audit-logs`,
    flat: true,
  },
]

export const SUPER_ADMIN_DEFAULT_OPEN = new Set(['operators', 'reports'])

export const SUPER_ADMIN_BRAND = {
  title: 'MY BUS Super Admin',
  shortTitle: 'Super Admin',
  icon: Shield,
} as const

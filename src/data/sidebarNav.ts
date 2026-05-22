import type { LucideIcon } from 'lucide-react'
import {
  AlertCircle,
  Bus,
  Crosshair,
  Gem,
  LayoutDashboard,
  Megaphone,
  Route,
  UserCog,
} from 'lucide-react'

export type NavChild = {
  id: string
  label: string
  to?: string
  badge?: 'New'
}

export type NavSection = {
  id: string
  label: string
  icon: LucideIcon
  to?: string
  children?: NavChild[]
  /** Direct link — no chevron / collapse */
  flat?: boolean
}

export const SIDEBAR_NAV: NavSection[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    to: '/dashboard',
  },
  {
    id: 'deals',
    label: 'MY Deals & Ads',
    icon: Megaphone,
    children: [
      { id: 'my-deals', label: 'MY Deals', to: '/deals' },
      { id: 'sponsored', label: 'Sponsored Listing', to: '/sponsored', badge: 'New' },
      { id: 'banner', label: 'Banner Ads', to: '/banner-ads' },
    ],
  },
  {
    id: 'complaints',
    label: 'Complaints & RnR',
    icon: AlertCircle,
    children: [
      { id: 'complaints-list', label: 'Complaints', to: '/complaints' },
      { id: 'rnr', label: 'Rates & Reviews', to: '/rates-reviews' },
    ],
  },
  {
    id: 'revmax',
    label: 'revMax',
    icon: Gem,
    children: [{ id: 'price-alert', label: 'Price Alert', to: '/price-alert' }],
  },
  {
    id: 'travel-agent',
    label: 'Travel Agent Programs',
    icon: UserCog,
    children: [
      { id: 'seatseller', label: 'SeatSeller Travel Agents', to: '/seatseller' },
      { id: 'ta-deals', label: 'Travel Agent Deals', to: '/travel-agent-deals' },
    ],
  },
  {
    id: 'route-suggestion',
    label: 'Route Suggestion',
    icon: Route,
    to: '/route-suggestion',
    flat: true,
  },
  {
    id: 'tracking',
    label: 'Tracking',
    icon: Crosshair,
    children: [
      { id: 'tracking-dash', label: 'Dashboard', to: '/tracking' },
      { id: 'gps', label: 'GPS Icons', to: '/tracking/gps-icons' },
      { id: 'sms', label: 'SMS Tracking', to: '/tracking/sms' },
      { id: 'arrival', label: 'Arrival Reports', to: '/tracking/arrival-reports' },
      { id: 'geocode', label: 'Geo Coding', to: '/tracking/geo-coding' },
      { id: 'vehicle-assign', label: 'Vehicle Assignment', badge: 'New', to: '/tracking/vehicle-assignment' },
      { id: 'vehicle-mgmt', label: 'Vehicle Management', badge: 'New', to: '/tracking/vehicle-management' },
    ],
  },
  {
    id: 'bus-config',
    label: 'Bus Configuration',
    icon: Bus,
    children: [
      { id: 'bus-images', label: 'Bus Images', to: '/bus-config/bus-images' },
      { id: 'rest-stops', label: 'Rest Stops', to: '/bus-config/rest-stops' },
      { id: 'service-notes', label: 'Service Notes', to: '/bus-config/service-notes' },
      { id: 'amenities', label: 'Amenities', to: '/bus-config/amenities' },
      { id: 'inventory-health-check', label: 'Inventory Health Check', to: '/bus-config/inventory-health-check' },
    ],
  },
  // {
  //   id: 'financials',
  //   label: 'Financials',
  //   icon: Wallet,
  //   children: [
  //     { id: 'invoices', label: 'Invoices' },
  //     { id: 'payments', label: 'Payments' },
  //     { id: 'settlements', label: 'Settlements' },
  //     { id: 'reports', label: 'Financial Reports' },
  //   ],
  // },
]

/** Section ids expanded by default (matches reference screenshots) */
export const DEFAULT_OPEN_SECTIONS = new Set([
  'deals',
  'complaints',
  'revmax',
  'travel-agent',
  'tracking',
  'bus-config',
  'financials',
])

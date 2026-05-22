export type PlatformSetting = {
  id: string
  label: string
  description: string
  value: string | boolean
  type: 'toggle' | 'text' | 'number'
}

export const PLATFORM_SETTINGS: PlatformSetting[] = [
  {
    id: 'maintenance',
    label: 'Maintenance mode',
    description: 'Disable operator logins during maintenance',
    value: false,
    type: 'toggle',
  },
  {
    id: 'auto-approve',
    label: 'Auto-approve operators',
    description: 'Automatically approve verified registrations',
    value: false,
    type: 'toggle',
  },
  {
    id: 'commission',
    label: 'Default commission (%)',
    description: 'Platform commission on gross bookings',
    value: '12',
    type: 'number',
  },
  {
    id: 'support-email',
    label: 'Support email',
    description: 'Shown on operator login page',
    value: 'support@mybus.in',
    type: 'text',
  },
]

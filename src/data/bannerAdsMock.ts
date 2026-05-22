export const BANNER_PACKAGES = [
  {
    id: 'shared',
    title: 'Shared package',
    description: 'Lower cost by showing your ads alongside other operators.',
    features: [
      'Personalise AD on MY BUS, MMT & Goibibo',
      'ADs on customise route and dates',
      'Shared visibility',
    ],
  },
  {
    id: 'standard',
    title: 'Standard package',
    description: 'Exclusive ad placement for maximum brand impact.',
    features: [
      'Personalise AD on MY BUS, MMT & Goibibo',
      'ADs on customise route and dates',
      'Fix spot for high visibility',
    ],
  },
] as const

export const RECOMMENDED_BANNER_COLUMNS = [
  'Route',
  'No. of services',
  'Avg. price/day',
  'Total price',
  'Duration',
  'Channels',
] as const

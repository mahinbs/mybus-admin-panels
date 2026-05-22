export const BUS_IMAGE_UPLOAD_TABS = ['All', 'Uploaded', 'Not Uploaded'] as const

export type BusImageUploadTab = (typeof BUS_IMAGE_UPLOAD_TABS)[number]

export const BUS_IMAGE_FILTER_CHIPS = [
  { id: 'assigned-services', label: 'Assigned services' },
  { id: 'old-images', label: 'Old images' },
  { id: 'category-missing', label: 'Category images missing' },
  { id: 'low-quality', label: 'Low Quality images' },
] as const

export type BusImageFilterChipId = (typeof BUS_IMAGE_FILTER_CHIPS)[number]['id']

export type BusImageStatusType = 'old' | 'missing' | 'low-quality'

export type BusImageRow = {
  id: string
  busType: string
  assignedServices: number
  imageCount: number
  statusLabel: string
  statusType: BusImageStatusType
  uploadState: 'uploaded' | 'not-uploaded' | 'partial'
  action: 'view-add' | 'upload'
  hasAssignedServices: boolean
  hasOldImages: boolean
  hasCategoryMissing: boolean
  hasLowQuality: boolean
}

export const BUS_IMAGE_ROWS: BusImageRow[] = [
  {
    id: '1',
    busType: 'Non A/C Seater / Sleeper (2+1)',
    assignedServices: 4,
    imageCount: 9,
    statusLabel: '8 images old',
    statusType: 'old',
    uploadState: 'uploaded',
    action: 'view-add',
    hasAssignedServices: true,
    hasOldImages: true,
    hasCategoryMissing: false,
    hasLowQuality: false,
  },
  {
    id: '2',
    busType: 'NON A/C Seater/ Sleeper (2+1)',
    assignedServices: 3,
    imageCount: 9,
    statusLabel: '8 images old',
    statusType: 'old',
    uploadState: 'uploaded',
    action: 'view-add',
    hasAssignedServices: true,
    hasOldImages: true,
    hasCategoryMissing: false,
    hasLowQuality: false,
  },
  {
    id: '3',
    busType: 'A/C Sleeper (2+1)',
    assignedServices: 2,
    imageCount: 9,
    statusLabel: '8 images old',
    statusType: 'old',
    uploadState: 'uploaded',
    action: 'view-add',
    hasAssignedServices: true,
    hasOldImages: true,
    hasCategoryMissing: false,
    hasLowQuality: false,
  },
  {
    id: '4',
    busType: 'A/C Seater / Sleeper (2+1)',
    assignedServices: 2,
    imageCount: 0,
    statusLabel: 'All categories missing',
    statusType: 'missing',
    uploadState: 'not-uploaded',
    action: 'upload',
    hasAssignedServices: true,
    hasOldImages: false,
    hasCategoryMissing: true,
    hasLowQuality: false,
  },
  {
    id: '5',
    busType: 'NON A/C Sleeper (2+1)',
    assignedServices: 2,
    imageCount: 5,
    statusLabel: '5 images old',
    statusType: 'old',
    uploadState: 'partial',
    action: 'view-add',
    hasAssignedServices: true,
    hasOldImages: true,
    hasCategoryMissing: false,
    hasLowQuality: true,
  },
]

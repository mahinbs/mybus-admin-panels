export const VM_EXPIRY_FILTERS = ['All', 'Expired', 'Expiring soon', 'Valid'] as const

export const VM_VENDOR_FILTERS = ['All', 'TrackingGo', 'FleetTrack', 'GPS India'] as const

export const VM_GPS_VENDORS = ['TrackingGo', 'FleetTrack', 'GPS India'] as const

export type VehicleGpsForm = {
  hasGpsDevice: boolean
  gpsVendor: string
  gpsDeviceId: string
}

export const VM_GPS_STATUS_FILTERS = ['All', 'Active', 'Inactive'] as const

export const VM_VEHICLE_STATUS_FILTERS = ['All', 'Assigned', 'Unassigned'] as const

export const VM_PAGE_SIZE_OPTIONS = ['10', '20', '50'] as const

export const IMAGE_CATEGORY_TABS = ['Bus Images', 'Professional Images'] as const

export const BUS_IMAGE_SUBCATEGORIES = [
  'Front',
  'Side',
  'Gangway/Aisle',
  'Seats',
  'Amenities',
  'Other',
] as const

export type VehicleMgmtRow = {
  id: string
  registrationNo: string
  secondaryId: string
  fitnessValidTill: string
  insuranceValidTill: string
  lastAssigned: string
  gpsId: string
  gpsVendor: string
  gpsLastSync: string
  vehicleStatus: 'Assigned' | 'Unassigned'
  gpsStatus: 'Active' | 'Inactive'
  imageCount: number
  expiryStatus: 'valid' | 'expired' | 'expiring'
}

export const VEHICLE_MGMT_ROWS: VehicleMgmtRow[] = [
  {
    id: '1',
    registrationNo: 'AR01U3339',
    secondaryId: 'ID : 8821041',
    fitnessValidTill: 'May 31st, 2027',
    insuranceValidTill: 'May 16th, 2027',
    lastAssigned: 'May 22nd',
    gpsId: 'GPS8821041',
    gpsVendor: 'TrackingGo',
    gpsLastSync: 'May 22nd, 2:45 PM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 0,
    expiryStatus: 'valid',
  },
  {
    id: '2',
    registrationNo: 'AP39TB1234',
    secondaryId: 'ID : 8821042',
    fitnessValidTill: 'Jun 15th, 2027',
    insuranceValidTill: 'Jun 1st, 2027',
    lastAssigned: 'May 21st',
    gpsId: 'GPS8821042',
    gpsVendor: 'TrackingGo',
    gpsLastSync: 'May 22nd, 1:30 PM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 2,
    expiryStatus: 'valid',
  },
  {
    id: '3',
    registrationNo: 'KA51AB9876',
    secondaryId: 'ID : 8821043',
    fitnessValidTill: 'Apr 20th, 2027',
    insuranceValidTill: 'Apr 5th, 2027',
    lastAssigned: 'May 20th',
    gpsId: 'GPS8821043',
    gpsVendor: 'FleetTrack',
    gpsLastSync: 'May 22nd, 12:15 PM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 0,
    expiryStatus: 'valid',
  },
  {
    id: '4',
    registrationNo: 'TN14AB5678',
    secondaryId: 'ID : 8821044',
    fitnessValidTill: 'Mar 10th, 2027',
    insuranceValidTill: 'Mar 1st, 2027',
    lastAssigned: 'May 19th',
    gpsId: 'GPS8821044',
    gpsVendor: 'TrackingGo',
    gpsLastSync: 'May 21st, 11:00 PM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Inactive',
    imageCount: 1,
    expiryStatus: 'expiring',
  },
  {
    id: '5',
    registrationNo: 'TS09UB4321',
    secondaryId: 'ID : 8821045',
    fitnessValidTill: 'Feb 28th, 2027',
    insuranceValidTill: 'Feb 15th, 2027',
    lastAssigned: 'May 18th',
    gpsId: 'GPS8821045',
    gpsVendor: 'GPS India',
    gpsLastSync: 'May 22nd, 10:20 AM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 0,
    expiryStatus: 'valid',
  },
  {
    id: '6',
    registrationNo: 'KL07CD8901',
    secondaryId: 'ID : 8821046',
    fitnessValidTill: 'Jan 31st, 2027',
    insuranceValidTill: 'Jan 20th, 2027',
    lastAssigned: 'May 17th',
    gpsId: 'GPS8821046',
    gpsVendor: 'TrackingGo',
    gpsLastSync: 'May 22nd, 9:05 AM',
    vehicleStatus: 'Unassigned',
    gpsStatus: 'Active',
    imageCount: 0,
    expiryStatus: 'valid',
  },
  {
    id: '7',
    registrationNo: 'MH12EF2345',
    secondaryId: 'ID : 8821047',
    fitnessValidTill: 'Dec 31st, 2026',
    insuranceValidTill: 'Dec 15th, 2026',
    lastAssigned: 'May 16th',
    gpsId: 'GPS8821047',
    gpsVendor: 'FleetTrack',
    gpsLastSync: 'May 21st, 8:40 PM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 4,
    expiryStatus: 'expiring',
  },
  {
    id: '8',
    registrationNo: 'GJ01GH6789',
    secondaryId: 'ID : 8821048',
    fitnessValidTill: 'Nov 30th, 2026',
    insuranceValidTill: 'Nov 10th, 2026',
    lastAssigned: 'May 15th',
    gpsId: 'GPS8821048',
    gpsVendor: 'TrackingGo',
    gpsLastSync: 'May 22nd, 7:55 AM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 0,
    expiryStatus: 'valid',
  },
  {
    id: '9',
    registrationNo: 'RJ14IJ3456',
    secondaryId: 'ID : 8821049',
    fitnessValidTill: 'Oct 20th, 2026',
    insuranceValidTill: 'Oct 1st, 2026',
    lastAssigned: 'May 14th',
    gpsId: 'GPS8821049',
    gpsVendor: 'GPS India',
    gpsLastSync: 'May 20th, 6:30 PM',
    vehicleStatus: 'Unassigned',
    gpsStatus: 'Inactive',
    imageCount: 0,
    expiryStatus: 'expired',
  },
  {
    id: '10',
    registrationNo: 'UP32KL7890',
    secondaryId: 'ID : 8821050',
    fitnessValidTill: 'Sep 15th, 2027',
    insuranceValidTill: 'Sep 1st, 2027',
    lastAssigned: 'May 22nd',
    gpsId: 'GPS8821050',
    gpsVendor: 'TrackingGo',
    gpsLastSync: 'May 22nd, 3:10 PM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 0,
    expiryStatus: 'valid',
  },
  {
    id: '11',
    registrationNo: 'WB19MN4567',
    secondaryId: 'ID : 8821051',
    fitnessValidTill: 'Aug 31st, 2027',
    insuranceValidTill: 'Aug 20th, 2027',
    lastAssigned: 'May 13th',
    gpsId: 'GPS8821051',
    gpsVendor: 'FleetTrack',
    gpsLastSync: 'May 22nd, 2:00 PM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 3,
    expiryStatus: 'valid',
  },
  {
    id: '12',
    registrationNo: 'OR05OP8901',
    secondaryId: 'ID : 8821052',
    fitnessValidTill: 'Jul 25th, 2027',
    insuranceValidTill: 'Jul 10th, 2027',
    lastAssigned: 'May 12th',
    gpsId: 'GPS8821052',
    gpsVendor: 'TrackingGo',
    gpsLastSync: 'May 22nd, 11:45 AM',
    vehicleStatus: 'Assigned',
    gpsStatus: 'Active',
    imageCount: 0,
    expiryStatus: 'valid',
  },
]

export const VA_SERVICE_FILTERS = [
  'All services',
  'Bangalore - Kanigiri',
  'Kanigiri - Bangalore',
  'Hyderabad - Bangalore',
  'Bangalore - Hyderabad',
  'Bangalore - Porumamilla',
  'Nellore - Bangalore',
] as const

export const VA_HUB_FILTERS = [
  'All hub',
  'Bangalore',
  'Kanigiri',
  'Hyderabad',
  'Nellore',
  'Porumamilla',
] as const

export const VA_VEHICLE_STATUS = ['All', 'Assigned', 'Not assigned'] as const

export const VA_PAGE_SIZE_OPTIONS = ['10', '20', '50'] as const

export const VA_VEHICLE_OPTIONS = [
  'AR01S0268',
  'KA01AB1234',
  'KA02CD5678',
  'AP09XY4321',
  'TS07MN8765',
] as const

export type VehicleAssignmentForm = {
  vehicleNo: string
  driver1Name: string
  driver1Contact: string
  driver2Name: string
  driver2Contact: string
  croContact: string
  lockCombination: boolean
  serviceRunningDay: string
}

export type VehicleAssignmentRow = {
  id: string
  time: string
  route: string
  serviceId: string
  hub: string
  vehicleNo: string | null
  driver1: string | null
  driver2: string | null
  departureIn: string
  serviceRunning: boolean
}

export const VEHICLE_ASSIGNMENT_ROWS: VehicleAssignmentRow[] = [
  {
    id: '1',
    time: '07:30 PM',
    route: 'Bangalore - Kanigiri',
    serviceId: 'Service ID : 2847193',
    hub: 'Bangalore',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '3 hr',
    serviceRunning: true,
  },
  {
    id: '2',
    time: '08:00 PM',
    route: 'Kanigiri - Bangalore',
    serviceId: 'Service ID : 2847194',
    hub: 'Kanigiri',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '3 hr',
    serviceRunning: true,
  },
  {
    id: '3',
    time: '08:15 PM',
    route: 'Bangalore - Kanigiri',
    serviceId: 'Service ID : 2847195',
    hub: 'Bangalore',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '4 hr',
    serviceRunning: true,
  },
  {
    id: '4',
    time: '08:30 PM',
    route: 'Hyderabad - Bangalore',
    serviceId: 'Service ID : 2847196',
    hub: 'Hyderabad',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '4 hr',
    serviceRunning: true,
  },
  {
    id: '5',
    time: '09:00 PM',
    route: 'Bangalore - Hyderabad',
    serviceId: 'Service ID : 2847197',
    hub: 'Bangalore',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '5 hr',
    serviceRunning: true,
  },
  {
    id: '6',
    time: '09:15 PM',
    route: 'Kanigiri - Bangalore',
    serviceId: 'Service ID : 2847198',
    hub: 'Kanigiri',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '5 hr',
    serviceRunning: true,
  },
  {
    id: '7',
    time: '09:30 PM',
    route: 'Nellore - Bangalore',
    serviceId: 'Service ID : 2847199',
    hub: 'Nellore',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '6 hr',
    serviceRunning: true,
  },
  {
    id: '8',
    time: '09:45 PM',
    route: 'Bangalore - Porumamilla',
    serviceId: 'Service ID : 2847200',
    hub: 'Bangalore',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '6 hr',
    serviceRunning: true,
  },
  {
    id: '9',
    time: '10:00 PM',
    route: 'Bangalore - Kanigiri',
    serviceId: 'Service ID : 2847201',
    hub: 'Bangalore',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '6 hr',
    serviceRunning: true,
  },
  {
    id: '10',
    time: '10:30 PM',
    route: 'Kanigiri - Bangalore',
    serviceId: 'Service ID : 2847202',
    hub: 'Kanigiri',
    vehicleNo: null,
    driver1: null,
    driver2: null,
    departureIn: '7 hr',
    serviceRunning: true,
  },
]

export type OperatorStatus = 'Active' | 'Pending' | 'Suspended'

export type BusOperator = {
  id: string
  operatorId: string
  name: string
  state: string
  email: string
  phone: string
  services: number
  status: OperatorStatus
  registeredOn: string
}

export const BUS_OPERATORS: BusOperator[] = [
  {
    id: '1',
    operatorId: '23754',
    name: 'Sri Vinayaka Travels',
    state: 'Karnataka',
    email: 'srivinayakamotorservice@gmail.com',
    phone: '9844415665',
    services: 24,
    status: 'Active',
    registeredOn: '15 Jan 2024',
  },
  {
    id: '2',
    operatorId: '23712',
    name: 'Express Bus Lines',
    state: 'Tamil Nadu',
    email: 'contact@expressbus.in',
    phone: '9876501234',
    services: 18,
    status: 'Active',
    registeredOn: '22 Mar 2024',
  },
  {
    id: '3',
    operatorId: '23698',
    name: 'Royal Travels',
    state: 'Andhra Pradesh',
    email: 'ops@royaltravels.com',
    phone: '9123456780',
    services: 0,
    status: 'Pending',
    registeredOn: '09 May 2026',
  },
  {
    id: '4',
    operatorId: '23645',
    name: 'GreenLine Motors',
    state: 'Kerala',
    email: 'admin@greenline.in',
    phone: '9988776655',
    services: 12,
    status: 'Active',
    registeredOn: '08 Aug 2023',
  },
  {
    id: '5',
    operatorId: '23590',
    name: 'City Connect Buses',
    state: 'Telangana',
    email: 'support@cityconnect.in',
    phone: '9012345678',
    services: 8,
    status: 'Suspended',
    registeredOn: '02 Nov 2022',
  },
  {
    id: '6',
    operatorId: '23501',
    name: 'Southern Star Travels',
    state: 'Karnataka',
    email: 'info@southernstar.com',
    phone: '9345678901',
    services: 0,
    status: 'Pending',
    registeredOn: '18 May 2026',
  },
]

export const OPERATOR_STATUS_FILTERS = ['All', 'Active', 'Pending', 'Suspended'] as const

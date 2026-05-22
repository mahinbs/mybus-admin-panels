export type PlatformComplaint = {
  id: string
  pnr: string
  operatorName: string
  route: string
  category: string
  status: 'Open' | 'In Progress' | 'Resolved'
  raisedOn: string
}

export const PLATFORM_COMPLAINTS: PlatformComplaint[] = [
  {
    id: 'C-8821',
    pnr: 'PNR8821041',
    operatorName: 'Sri Vinayaka Travels',
    route: 'Bangalore - Kanigiri',
    category: 'Delay',
    status: 'Open',
    raisedOn: '22 May 2026',
  },
  {
    id: 'C-8819',
    pnr: 'PNR8819022',
    operatorName: 'Express Bus Lines',
    route: 'Chennai - Coimbatore',
    category: 'Refund',
    status: 'In Progress',
    raisedOn: '21 May 2026',
  },
  {
    id: 'C-8815',
    pnr: 'PNR8815001',
    operatorName: 'GreenLine Motors',
    route: 'Kochi - Bangalore',
    category: 'Staff behaviour',
    status: 'Resolved',
    raisedOn: '20 May 2026',
  },
]

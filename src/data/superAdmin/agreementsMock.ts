export type PlatformAgreement = {
  id: string
  operatorName: string
  operatorId: string
  title: string
  status: 'Pending' | 'Active' | 'Expired'
  validTill: string
  submittedOn: string
}

export const PLATFORM_AGREEMENTS: PlatformAgreement[] = [
  {
    id: 'AGR-101',
    operatorName: 'Sri Vinayaka Travels',
    operatorId: '23754',
    title: 'Platform service agreement 2026',
    status: 'Pending',
    validTill: '31 Dec 2026',
    submittedOn: '20 May 2026',
  },
  {
    id: 'AGR-098',
    operatorName: 'Express Bus Lines',
    operatorId: '23712',
    title: 'Revenue share amendment',
    status: 'Active',
    validTill: '30 Jun 2026',
    submittedOn: '01 Apr 2026',
  },
  {
    id: 'AGR-095',
    operatorName: 'Royal Travels',
    operatorId: '23698',
    title: 'Initial onboarding agreement',
    status: 'Pending',
    validTill: '31 Mar 2027',
    submittedOn: '09 May 2026',
  },
  {
    id: 'AGR-080',
    operatorName: 'GreenLine Motors',
    operatorId: '23645',
    title: 'Platform service agreement 2025',
    status: 'Expired',
    validTill: '31 Dec 2025',
    submittedOn: '10 Jan 2025',
  },
]

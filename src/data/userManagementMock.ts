export type ManagedUser = {
  id: string
  accountId: string
  username: string
  name: string
  mobile: string
  mobileVerified: boolean
  email: string
  accountType: string
  active: boolean
}

export const MANAGED_USERS: ManagedUser[] = [
  {
    id: '1',
    accountId: '23678389',
    username: 'jagadeesh.admin',
    name: 'Jagadeesh Reddy Arjun',
    mobile: '9844415665',
    mobileVerified: true,
    email: 'srivinayakamotorservice@gmail.com',
    accountType: 'admin',
    active: true,
  },
  {
    id: '2',
    accountId: '23678401',
    username: 'ops.manager',
    name: 'Ramesh Kumar',
    mobile: '9876543210',
    mobileVerified: true,
    email: 'ops@srivinayaka.com',
    accountType: 'operator',
    active: true,
  },
  {
    id: '3',
    accountId: '23678412',
    username: 'support.user',
    name: 'Priya Sharma',
    mobile: '9123456789',
    mobileVerified: false,
    email: 'support@srivinayaka.com',
    accountType: 'support',
    active: false,
  },
]

export type AuditLogEntry = {
  id: string
  timestamp: string
  actor: string
  action: string
  entity: string
  details: string
}

export const AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: '1',
    timestamp: '22 May 2026, 5:42 PM',
    actor: 'Platform Admin',
    action: 'Approved operator',
    entity: 'Royal Travels',
    details: 'Operator ID 23698 activated',
  },
  {
    id: '2',
    timestamp: '22 May 2026, 3:10 PM',
    actor: 'Support Lead',
    action: 'Updated complaint',
    entity: 'C-8819',
    details: 'Status changed to In Progress',
  },
  {
    id: '3',
    timestamp: '21 May 2026, 11:00 AM',
    actor: 'Platform Admin',
    action: 'Suspended operator',
    entity: 'City Connect Buses',
    details: 'Policy violation — manual review',
  },
  {
    id: '4',
    timestamp: '20 May 2026, 9:30 AM',
    actor: 'Finance Ops',
    action: 'Exported report',
    entity: 'Revenue MTD',
    details: 'CSV download — April–May 2026',
  },
]

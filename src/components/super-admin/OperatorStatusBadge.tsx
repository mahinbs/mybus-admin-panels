import type { OperatorStatus } from '../../data/superAdmin/operatorsMock.ts'

const styles: Record<OperatorStatus, string> = {
  Active: 'bg-success-light text-success',
  Pending: 'bg-warning-light text-warning',
  Suspended: 'bg-danger-light text-danger',
}

export default function OperatorStatusBadge({ status }: { status: OperatorStatus }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  )
}

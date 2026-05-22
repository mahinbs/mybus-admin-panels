import { useMemo, useState } from 'react'
import { filterIrRequests } from '../../data/inventoryHealthCheckMock.ts'

export default function StatusTab() {
  const [searchQuery, setSearchQuery] = useState('')

  const requests = useMemo(() => filterIrRequests(searchQuery), [searchQuery])

  return (
    <div className="px-4 py-6 lg:px-6">
      <div className="flex flex-col gap-4 border-b border-secondary-200 pb-4 sm:flex-row sm:items-center sm:justify-end">
        <div className="flex w-full flex-col gap-1.5 sm:w-auto sm:flex-row sm:items-center">
          <label htmlFor="ir-key-search" className="text-sm font-semibold text-ink sm:shrink-0">
            Search:
          </label>
          <input
            id="ir-key-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search IR Request Key here"
            className="h-10 w-full min-w-0 rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:min-w-[280px]"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-muted">Requests triggered in the last 7 days</p>
      <hr className="mt-3 border-secondary-200" />

      {requests.length === 0 ? (
        <p className="py-16 text-center text-sm font-medium text-danger">
          No inventory refresh requests were triggered in the last 7 days
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-md border border-secondary-200">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                <th className="px-4 py-3">IR Request Key</th>
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3">Triggered at</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.key} className="border-b border-secondary-100 last:border-0">
                  <td className="px-4 py-3.5 font-medium text-ink">{req.key}</td>
                  <td className="px-4 py-3.5 text-ink">{req.route}</td>
                  <td className="px-4 py-3.5 text-ink-muted">{req.triggeredAt}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        req.status === 'Completed'
                          ? 'bg-success-light text-success'
                          : req.status === 'In Progress'
                            ? 'bg-warning-light text-warning'
                            : 'bg-danger-light text-danger'
                      }`}
                    >
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

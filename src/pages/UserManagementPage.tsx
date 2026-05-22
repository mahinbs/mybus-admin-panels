import { Check, ChevronLeft, ChevronRight, Filter, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import AgreementBanner from '../components/shared/AgreementBanner.tsx'
import UserActionsMenu from '../components/user-management/UserActionsMenu.tsx'
import UserStatusToggle from '../components/user-management/UserStatusToggle.tsx'
import { MANAGED_USERS, type ManagedUser } from '../data/userManagementMock.ts'

export default function UserManagementPage() {
  const [users, setUsers] = useState<ManagedUser[]>(MANAGED_USERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return users
    return users.filter(
      (u) =>
        u.username.toLowerCase().includes(q) ||
        u.name.toLowerCase().includes(q) ||
        u.accountId.toLowerCase().includes(q) ||
        u.accountType.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.mobile.includes(q),
    )
  }, [users, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)
  const rangeStart = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1
  const rangeEnd = Math.min(safePage * pageSize, filtered.length)

  const toggleActive = (id: string, active: boolean) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, active } : u)))
  }

  return (
    <div className="-m-4 min-w-0 bg-[#eef0f3] lg:-m-6">
      <AgreementBanner />

      <div className="border-b border-secondary-200 bg-surface px-3 sm:px-4 lg:px-6">
        <h1 className="inline-block border-b-2 border-primary py-3 text-base font-bold text-ink sm:text-lg">
          User Management
        </h1>
      </div>

      <div className="space-y-4 px-3 py-4 sm:px-4 lg:px-6 lg:py-5">
        <button
          type="button"
          className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-md border border-primary/30 bg-primary-50 px-4 text-sm font-bold text-primary transition hover:bg-primary-100 sm:w-auto"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Add user
        </button>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="flex flex-col gap-3 border-b border-secondary-200 px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4 sm:py-4">
            <p className="text-sm text-ink-muted">
              Showing {rangeStart} to {rangeEnd} of {filtered.length} users
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <button
                type="button"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-secondary-200 px-3 text-sm font-medium text-ink hover:bg-surface-muted sm:h-9"
                aria-label="Filter users"
              >
                <Filter className="h-4 w-4" strokeWidth={2} />
                Filter
              </button>
              <div className="relative min-w-0 flex-1 sm:min-w-[280px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setPage(1)
                  }}
                  placeholder="Search for a user name, ID or an account type"
                  className="h-10 w-full rounded-md border border-secondary-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Mobile: user cards */}
          <ul className="divide-y divide-secondary-100 md:hidden">
            {pageRows.length === 0 ? (
              <li className="px-4 py-10 text-center text-sm text-ink-muted">No users found.</li>
            ) : (
              pageRows.map((user) => (
                <li key={user.id} className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-ink">{user.name}</p>
                      <p className="text-xs text-ink-muted">@{user.username}</p>
                    </div>
                    <UserActionsMenu userName={user.name} />
                  </div>
                  <dl className="mt-3 grid gap-2 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">ID/Account</dt>
                      <dd className="font-medium text-ink">{user.accountId}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Mobile</dt>
                      <dd className="flex items-center gap-1 font-medium text-ink">
                        {user.mobile}
                        {user.mobileVerified && (
                          <Check className="h-4 w-4 text-success" strokeWidth={2.5} />
                        )}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Email</dt>
                      <dd className="break-all text-right text-ink">{user.email}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Account</dt>
                      <dd className="text-ink">{user.accountType}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <dt className="text-ink-muted">Status</dt>
                      <dd>
                        <UserStatusToggle
                          checked={user.active}
                          onChange={(active) => toggleActive(user.id, active)}
                        />
                      </dd>
                    </div>
                  </dl>
                </li>
              ))
            )}
          </ul>

          {/* Desktop: table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">ID/Account</th>
                  <th className="px-4 py-3">Username</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Mobile number</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Account</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-ink-muted">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  pageRows.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40"
                    >
                      <td className="px-4 py-3.5 font-medium text-ink">{user.accountId}</td>
                      <td className="px-4 py-3.5 text-ink">{user.username}</td>
                      <td className="px-4 py-3.5 text-ink">{user.name}</td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1.5 text-ink">
                          {user.mobile}
                          {user.mobileVerified && (
                            <Check className="h-4 w-4 text-success" strokeWidth={2.5} />
                          )}
                        </span>
                      </td>
                      <td className="max-w-[200px] truncate px-4 py-3.5 text-ink" title={user.email}>
                        {user.email}
                      </td>
                      <td className="px-4 py-3.5 capitalize text-ink">{user.accountType}</td>
                      <td className="px-4 py-3.5">
                        <UserStatusToggle
                          checked={user.active}
                          onChange={(active) => toggleActive(user.id, active)}
                        />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <UserActionsMenu userName={user.name} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-secondary-200 px-3 py-3 sm:px-4">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="rounded border border-secondary-200 p-1.5 disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="flex h-8 min-w-[2rem] items-center justify-center rounded border border-primary bg-primary px-2 text-sm font-bold text-ink-inverse">
              {safePage}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage(safePage + 1)}
              className="rounded border border-secondary-200 p-1.5 disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

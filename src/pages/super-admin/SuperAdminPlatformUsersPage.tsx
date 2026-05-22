import { Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import { PLATFORM_USERS, type PlatformUser } from '../../data/superAdmin/platformUsersMock.ts'

const ROLE_LABELS: Record<PlatformUser['role'], string> = {
  super_admin: 'Super Admin',
  support: 'Support',
  finance: 'Finance',
}

export default function SuperAdminPlatformUsersPage() {
  const [users, setUsers] = useState(PLATFORM_USERS)
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        ROLE_LABELS[u.role].toLowerCase().includes(q),
    )
  }, [users, search])

  const toggleActive = (id: string) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, active: !u.active } : u)))
  }

  return (
    <SuperAdminPageShell
      title="Platform users"
      subtitle="Internal team with access to super admin functions"
      action={
        <button
          type="button"
          className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-md bg-secondary-900 px-4 text-sm font-bold text-ink-inverse sm:w-auto"
        >
          <Plus className="h-4 w-4" />
          Add user
        </button>
      }
    >
      <section className="overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
        <div className="border-b border-secondary-200 px-3 py-3 sm:px-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email"
              className="h-10 w-full rounded-md border border-secondary-200 pl-9 pr-3 text-sm outline-none focus:border-secondary-900 focus:ring-1 focus:ring-secondary-900"
            />
          </div>
        </div>

        <ul className="divide-y divide-secondary-100 md:hidden">
          {filtered.map((user) => (
            <li key={user.id} className="flex items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold text-ink">{user.name}</p>
                <p className="text-xs text-ink-muted">{user.email}</p>
                <p className="mt-1 text-xs">{ROLE_LABELS[user.role]}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleActive(user.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  user.active ? 'bg-success-light text-success' : 'bg-secondary-100 text-ink-muted'
                }`}
              >
                {user.active ? 'Active' : 'Inactive'}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-secondary-200 bg-surface-muted/60 text-xs font-semibold uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Last login</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 font-medium">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{ROLE_LABELS[user.role]}</td>
                  <td className="px-4 py-3 text-ink-muted">{user.lastLogin}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleActive(user.id)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        user.active
                          ? 'bg-success-light text-success'
                          : 'bg-secondary-100 text-ink-muted'
                      }`}
                    >
                      {user.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SuperAdminPageShell>
  )
}

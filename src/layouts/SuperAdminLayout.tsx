import { Outlet } from 'react-router-dom'
import SuperAdminHeader from '../components/super-admin/SuperAdminHeader.tsx'
import SuperAdminSidebar from '../components/super-admin/SuperAdminSidebar.tsx'
import { SuperAdminShellProvider } from '../contexts/SuperAdminShellContext.tsx'

export default function SuperAdminLayout() {
  return (
    <SuperAdminShellProvider>
      <div className="flex min-h-screen bg-surface-muted">
        <SuperAdminSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <SuperAdminHeader />
          <main className="flex-1 p-4 lg:p-6">
            <Outlet />
          </main>
          <footer className="flex items-center gap-2 border-t border-secondary-200 bg-surface px-6 py-3">
            <span className="text-xs text-ink-muted">MY BUS Platform — Super Admin</span>
          </footer>
        </div>
      </div>
    </SuperAdminShellProvider>
  )
}

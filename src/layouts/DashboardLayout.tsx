import { Outlet } from 'react-router-dom'
import DashboardHeader from '../components/dashboard/DashboardHeader.tsx'
import DashboardSidebar from '../components/dashboard/DashboardSidebar.tsx'
import { DashboardShellProvider } from '../contexts/DashboardShellContext.tsx'

export default function DashboardLayout() {
  return (
    <DashboardShellProvider>
    <div className="flex min-h-screen bg-surface-muted">
      <DashboardSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader />
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
        <footer className="flex items-center gap-2 border-t border-secondary-200 bg-surface px-6 py-3">
          <span className="text-xs text-ink-muted">Powered by</span>
          <img src="/logo.png" alt="MY BUS" className="h-5 w-auto object-contain" />
        </footer>
      </div>
    </div>
    </DashboardShellProvider>
  )
}

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type DashboardShellContextValue = {
  mobileSidebarOpen: boolean
  openMobileSidebar: () => void
  closeMobileSidebar: () => void
}

const DashboardShellContext = createContext<DashboardShellContextValue | null>(null)

export function DashboardShellProvider({ children }: { children: ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const openMobileSidebar = useCallback(() => setMobileSidebarOpen(true), [])
  const closeMobileSidebar = useCallback(() => setMobileSidebarOpen(false), [])

  const value = useMemo(
    () => ({
      mobileSidebarOpen,
      openMobileSidebar,
      closeMobileSidebar,
    }),
    [mobileSidebarOpen, openMobileSidebar, closeMobileSidebar],
  )

  return (
    <DashboardShellContext.Provider value={value}>{children}</DashboardShellContext.Provider>
  )
}

export function useDashboardShell() {
  const ctx = useContext(DashboardShellContext)
  if (!ctx) {
    throw new Error('useDashboardShell must be used within DashboardShellProvider')
  }
  return ctx
}

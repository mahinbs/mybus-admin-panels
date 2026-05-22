import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type SuperAdminShellContextValue = {
  mobileSidebarOpen: boolean
  openMobileSidebar: () => void
  closeMobileSidebar: () => void
}

const SuperAdminShellContext = createContext<SuperAdminShellContextValue | null>(null)

export function SuperAdminShellProvider({ children }: { children: ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const openMobileSidebar = useCallback(() => setMobileSidebarOpen(true), [])
  const closeMobileSidebar = useCallback(() => setMobileSidebarOpen(false), [])

  const value = useMemo(
    () => ({ mobileSidebarOpen, openMobileSidebar, closeMobileSidebar }),
    [mobileSidebarOpen, openMobileSidebar, closeMobileSidebar],
  )

  return (
    <SuperAdminShellContext.Provider value={value}>{children}</SuperAdminShellContext.Provider>
  )
}

export function useSuperAdminShell() {
  const ctx = useContext(SuperAdminShellContext)
  if (!ctx) throw new Error('useSuperAdminShell must be used within SuperAdminShellProvider')
  return ctx
}

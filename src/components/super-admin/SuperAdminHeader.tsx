import { ChevronDown, Menu, Shield } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSuperAdminShell } from '../../contexts/SuperAdminShellContext.tsx'
import { SUPER_ADMIN_BRAND } from '../../data/superAdmin/superAdminSidebarNav.ts'

const USER_MENU_ITEMS = [
  { id: 'settings', label: 'Platform Settings', to: '/super-admin/settings' },
  { id: 'operator-login', label: 'Operator login', to: '/login' },
  { id: 'logout', label: 'Logout' },
] as const

export default function SuperAdminHeader() {
  const { openMobileSidebar } = useSuperAdminShell()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const timeStr = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })

  useEffect(() => {
    if (!menuOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen])

  const handleMenuAction = (item: (typeof USER_MENU_ITEMS)[number]) => {
    setMenuOpen(false)
    if (item.id === 'logout') {
      navigate('/super-admin/login')
      return
    }
    if ('to' in item && item.to) {
      navigate(item.to)
    }
  }

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-secondary-200 bg-surface px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={openMobileSidebar}
          className="rounded p-1 text-secondary hover:bg-surface-muted lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <Shield className="hidden h-5 w-5 text-secondary-900 sm:block" strokeWidth={1.75} />
          <div>
            <h1 className="text-base font-bold text-secondary-900 lg:text-lg">
              {SUPER_ADMIN_BRAND.title}
            </h1>
            <p className="text-sm text-ink-muted">
              {dateStr} | {timeStr}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <Link
          to="/login"
          className="hidden text-sm font-medium text-primary hover:text-primary-dark sm:inline"
        >
          Operator panel
        </Link>
        <button
          type="button"
          className="hidden items-center gap-1 text-sm font-medium text-secondary-900 hover:text-primary sm:flex"
        >
          Platform Admin
          <ChevronDown className="h-4 w-4" />
        </button>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-900 text-sm font-bold text-ink-inverse transition hover:ring-2 hover:ring-secondary-400"
          >
            P
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-[calc(100%+10px)] z-50 min-w-[200px] rounded-md border border-secondary-200 bg-surface py-1 shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
            >
              <span
                className="absolute -top-1.5 right-3 h-3 w-3 rotate-45 border-l border-t border-secondary-200 bg-surface"
                aria-hidden
              />
              {USER_MENU_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleMenuAction(item)}
                  className="block w-full px-4 py-2.5 text-left text-sm text-ink transition hover:bg-secondary-100 hover:text-secondary-900"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

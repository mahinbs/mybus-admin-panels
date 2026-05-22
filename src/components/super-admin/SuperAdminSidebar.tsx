import { ChevronDown, ChevronUp, Shield, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useSuperAdminShell } from '../../contexts/SuperAdminShellContext.tsx'
import {
  SUPER_ADMIN_BRAND,
  SUPER_ADMIN_DEFAULT_OPEN,
  SUPER_ADMIN_SIDEBAR_NAV,
  type SuperNavChild,
  type SuperNavSection,
} from '../../data/superAdmin/superAdminSidebarNav.ts'

function navChildNeedsEndMatch(child: SuperNavChild, siblings: SuperNavChild[]): boolean {
  const path = child.to
  return siblings.some(
    (other) =>
      other.id !== child.id &&
      other.to.length > path.length &&
      other.to.startsWith(`${path}/`),
  )
}

const COLLAPSED_W = 56
const EXPANDED_W = 268

function NavBadge({ badge }: { badge: 'New' | number }) {
  if (badge === 'New') {
    return (
      <span className="shrink-0 rounded-full bg-success px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink-inverse">
        New
      </span>
    )
  }
  return (
    <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-warning px-1 text-[10px] font-bold text-ink-inverse">
      {badge}
    </span>
  )
}

export default function SuperAdminSidebar() {
  const { mobileSidebarOpen, closeMobileSidebar } = useSuperAdminShell()
  const [hovered, setHovered] = useState(false)
  const [openSections, setOpenSections] = useState<Set<string>>(
    () => new Set(SUPER_ADMIN_DEFAULT_OPEN),
  )
  const location = useLocation()

  const toggleSection = useCallback((id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const isExpanded = mobileSidebarOpen || hovered

  useEffect(() => {
    if (!mobileSidebarOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileSidebar()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [mobileSidebarOpen, closeMobileSidebar])

  useEffect(() => {
    closeMobileSidebar()
  }, [location.pathname, closeMobileSidebar])

  return (
    <>
      {mobileSidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          aria-label="Close menu"
          onClick={closeMobileSidebar}
        />
      )}

      <div className="hidden shrink-0 lg:block" style={{ width: COLLAPSED_W }} aria-hidden />

      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-secondary-200 bg-surface shadow-[4px_0_24px_rgba(0,0,0,0.06)] transition-[transform,width] duration-300 ease-in-out lg:z-40 lg:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: isExpanded ? EXPANDED_W : COLLAPSED_W }}
      >
        <div className="flex items-center justify-end border-b border-secondary-200 px-3 py-2 lg:hidden">
          <button
            type="button"
            onClick={closeMobileSidebar}
            className="rounded p-1 text-ink-muted hover:bg-surface-muted hover:text-ink"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto overflow-x-hidden py-3 [scrollbar-width:thin]">
            {SUPER_ADMIN_SIDEBAR_NAV.filter((s) => s.id === 'dashboard').map((section) => (
              <SuperSidebarLink
                key={section.id}
                section={section}
                expanded={isExpanded}
                onNavigate={closeMobileSidebar}
              />
            ))}

            {SUPER_ADMIN_SIDEBAR_NAV.filter((s) => s.id !== 'dashboard').map((section) => (
              <SuperSidebarSection
                key={section.id}
                section={section}
                expanded={isExpanded}
                isOpen={openSections.has(section.id)}
                onToggle={() => toggleSection(section.id)}
                onNavigate={closeMobileSidebar}
              />
            ))}
          </div>

          <div
            className={`flex items-center border-t border-secondary-200 py-3 ${
              isExpanded ? 'justify-start gap-2 px-4' : 'justify-center px-0'
            }`}
          >
            <Shield className="h-7 w-7 shrink-0 text-secondary-900" strokeWidth={1.5} />
            {isExpanded && (
              <span className="truncate text-xs font-semibold text-secondary-900">
                {SUPER_ADMIN_BRAND.shortTitle}
              </span>
            )}
          </div>
        </nav>
      </aside>
    </>
  )
}

function SuperSidebarLink({
  section,
  expanded,
  onNavigate,
}: {
  section: SuperNavSection
  expanded: boolean
  onNavigate?: () => void
}) {
  const Icon = section.icon

  return (
    <NavLink
      to={section.to ?? '/super-admin/dashboard'}
      end
      title={section.label}
      onClick={onNavigate}
      className={({ isActive }) =>
        `group relative mx-2 flex items-center gap-3 py-2.5 transition ${
          expanded ? 'rounded-r-md px-3' : 'justify-center rounded-lg px-0'
        } ${
          isActive
            ? expanded
              ? 'border-l-4 border-l-secondary-900 bg-secondary-100 text-secondary-900'
              : 'bg-secondary-100 text-secondary-900'
            : expanded
              ? 'border-l-4 border-l-transparent text-ink hover:bg-surface-muted'
              : 'text-ink hover:bg-surface-muted'
        }`
      }
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
      {expanded && (
        <>
          <span className="flex-1 truncate text-sm font-semibold">{section.label}</span>
          {section.badge != null && <NavBadge badge={section.badge} />}
        </>
      )}
    </NavLink>
  )
}

function SuperSidebarSection({
  section,
  expanded,
  isOpen,
  onToggle,
  onNavigate,
}: {
  section: SuperNavSection
  expanded: boolean
  isOpen: boolean
  onToggle: () => void
  onNavigate?: () => void
}) {
  const Icon = section.icon
  const hasChildren = section.children && section.children.length > 0

  if (section.flat && section.to) {
    return (
      <NavLink
        to={section.to}
        end
        title={section.label}
        onClick={onNavigate}
        className={({ isActive }) =>
          `group relative mx-2 flex items-center gap-3 py-2.5 transition ${
            expanded ? 'rounded-r-md px-3' : 'justify-center rounded-lg px-0'
          } ${
            isActive
              ? expanded
                ? 'border-l-4 border-l-secondary-900 bg-secondary-100 text-secondary-900'
                : 'bg-secondary-100 text-secondary-900'
              : expanded
                ? 'border-l-4 border-l-transparent text-ink hover:bg-surface-muted'
                : 'text-ink hover:bg-surface-muted'
          }`
        }
      >
        <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
        {expanded && <span className="truncate text-sm font-medium">{section.label}</span>}
      </NavLink>
    )
  }

  if (section.to && !hasChildren) {
    return <SuperSidebarLink section={section} expanded={expanded} onNavigate={onNavigate} />
  }

  if (!hasChildren) return null

  return (
    <div className="mt-0.5">
      <button
        type="button"
        onClick={() => expanded && onToggle()}
        title={section.label}
        className={`mx-2 flex w-[calc(100%-16px)] items-center gap-3 rounded-md py-2.5 text-left text-ink transition hover:bg-surface-muted ${
          expanded ? 'px-3' : 'justify-center'
        }`}
      >
        <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
        {expanded && (
          <>
            <span className="flex-1 truncate text-sm font-medium">{section.label}</span>
            {isOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-ink-muted" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted" />
            )}
          </>
        )}
      </button>

      {expanded && isOpen && (
        <ul className="relative ml-6 mr-2 border-l border-secondary-200 py-1 pl-3">
          {section.children!.map((child) => (
            <li key={child.id}>
              <NavLink
                to={child.to}
                end={navChildNeedsEndMatch(child, section.children!)}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left text-sm transition ${
                    isActive
                      ? 'bg-secondary-100 font-medium text-ink'
                      : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                  }`
                }
              >
                <span className="truncate">{child.label}</span>
                {child.badge != null && <NavBadge badge={child.badge} />}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

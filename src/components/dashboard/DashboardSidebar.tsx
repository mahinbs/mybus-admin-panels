import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useDashboardShell } from '../../contexts/DashboardShellContext.tsx'
import {
  DEFAULT_OPEN_SECTIONS,
  SIDEBAR_NAV,
  type NavChild,
  type NavSection,
} from '../../data/sidebarNav.ts'

/** Parent paths must use exact match so /tracking does not stay active on /tracking/gps-icons */
function navChildNeedsEndMatch(child: NavChild, siblings: NavChild[]): boolean {
  const path = child.to
  if (!path) return false
  return siblings.some(
    (other) =>
      other.id !== child.id &&
      other.to != null &&
      other.to.length > path.length &&
      other.to.startsWith(`${path}/`),
  )
}

const COLLAPSED_W = 56
const EXPANDED_W = 268

function NewBadge() {
  return (
    <span className="shrink-0 rounded-full bg-success px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink-inverse">
      New
    </span>
  )
}

export default function DashboardSidebar() {
  const { mobileSidebarOpen, closeMobileSidebar } = useDashboardShell()
  const [hovered, setHovered] = useState(false)
  const [openSections, setOpenSections] = useState<Set<string>>(
    () => new Set(DEFAULT_OPEN_SECTIONS),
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

  // const collapseAll = useCallback(() => {
  //   setOpenSections(new Set())
  // }, [])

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

      {/* Spacer — reserves collapsed width on desktop only */}
      <div
        className="hidden shrink-0 lg:block"
        style={{ width: COLLAPSED_W }}
        aria-hidden
      />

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
          <div
            className="flex-1 overflow-y-auto overflow-x-hidden py-3 [scrollbar-width:thin]"
          >
            {/* Dashboard */}
            {SIDEBAR_NAV.filter((s) => s.id === 'dashboard').map((section) => (
              <SidebarLink
                key={section.id}
                section={section}
                expanded={isExpanded}
                isActive={location.pathname === section.to}
                onNavigate={closeMobileSidebar}
              />
            ))}

            {/* Collapse all */}
            {/* {isExpanded && (
              <button
                type="button"
                onClick={collapseAll}
                className="mx-3 mb-2 mt-1 flex w-[calc(100%-24px)] items-center gap-2 border-t border-secondary-200 pt-3 text-xs font-medium text-ink-muted transition hover:text-primary"
              >
                <Minus className="h-3.5 w-3.5 shrink-0" />
                <span>Collapse all</span>
                <ChevronUp className="ml-auto h-3.5 w-3.5" />
              </button>
            )} */}

            {/* Rest of nav */}
            {SIDEBAR_NAV.filter((s) => s.id !== 'dashboard').map((section) => (
              <SidebarSection
                key={section.id}
                section={section}
                expanded={isExpanded}
                isOpen={openSections.has(section.id)}
                onToggle={() => toggleSection(section.id)}
                onNavigate={closeMobileSidebar}
              />
            ))}
          </div>

          {/* Logo strip */}
          <div
            className={`flex items-center border-t border-secondary-200 py-3 ${
              isExpanded ? 'justify-start gap-2 px-4' : 'justify-center px-0'
            }`}
          >
            <img src="/logo.png" alt="MY BUS" className="h-7 w-7 shrink-0 object-contain" />
            {isExpanded && (
              <span className="truncate text-xs font-semibold text-primary">MY BUS</span>
            )}
          </div>
        </nav>
      </aside>
    </>
  )
}

function SidebarLink({
  section,
  expanded,
  isActive,
  onNavigate,
}: {
  section: NavSection
  expanded: boolean
  isActive: boolean
  onNavigate?: () => void
}) {
  const Icon = section.icon

  return (
    <NavLink
      to={section.to ?? '/dashboard'}
      end={section.to !== undefined}
      title={section.label}
      onClick={onNavigate}
      className={`group relative mx-2 flex items-center gap-3 py-2.5 transition ${
        expanded ? 'rounded-r-md px-3' : 'justify-center rounded-lg px-0'
      } ${
        isActive
          ? expanded
            ? 'border-l-4 border-l-primary bg-primary-50 text-primary'
            : 'bg-primary-50 text-primary'
          : expanded
            ? 'border-l-4 border-l-transparent text-ink hover:bg-surface-muted'
            : 'text-ink hover:bg-surface-muted'
      }`}
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
      {expanded && <span className="truncate text-sm font-semibold">{section.label}</span>}
    </NavLink>
  )
}

function SidebarSection({
  section,
  expanded,
  isOpen,
  onToggle,
  onNavigate,
}: {
  section: NavSection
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
                ? 'border-l-4 border-l-primary bg-primary-50 text-primary'
                : 'bg-primary-50 text-primary'
              : expanded
                ? 'border-l-4 border-l-transparent text-ink hover:bg-surface-muted'
                : 'text-ink hover:bg-surface-muted'
          }`
        }
      >
        <Icon className="h-5 w-5 shrink-0 text-ink" strokeWidth={1.75} />
        {expanded && (
          <span className="truncate text-sm font-medium">
            {section.id === 'marketplace' ? (
              <>
                <span className="font-bold text-primary">MY BUS</span>{' '}
                <span className="text-ink">MarketPlace</span>
              </>
            ) : (
              section.label
            )}
          </span>
        )}
      </NavLink>
    )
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
          {section.children!.map((child) => {
            const itemClass = (active: boolean) =>
              `flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left text-sm transition ${
                active
                  ? 'bg-secondary-100 font-medium text-ink'
                  : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
              }`

            return (
              <li key={child.id}>
                {child.to ? (
                  <NavLink
                    to={child.to}
                    end={navChildNeedsEndMatch(child, section.children!)}
                    onClick={onNavigate}
                    className={({ isActive }) => itemClass(isActive)}
                  >
                    <span className="truncate">{child.label}</span>
                    {child.badge === 'New' && <NewBadge />}
                  </NavLink>
                ) : (
                  <button type="button" className={itemClass(false)}>
                    <span className="truncate">{child.label}</span>
                    {child.badge === 'New' && <NewBadge />}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

import { useState } from 'react'
import SuperAdminPageShell from '../../components/super-admin/SuperAdminPageShell.tsx'
import { PLATFORM_SETTINGS, type PlatformSetting } from '../../data/superAdmin/settingsMock.ts'

export default function SuperAdminSettingsPage() {
  const [settings, setSettings] = useState<PlatformSetting[]>(PLATFORM_SETTINGS)

  const updateSetting = (id: string, value: string | boolean) => {
    setSettings((prev) => prev.map((s) => (s.id === id ? { ...s, value } : s)))
  }

  return (
    <SuperAdminPageShell
      title="Platform settings"
      subtitle="Global configuration applied to all operators"
      action={
        <button
          type="button"
          className="h-10 w-full rounded-md bg-secondary-900 px-4 text-sm font-bold text-ink-inverse sm:w-auto"
        >
          Save changes
        </button>
      }
    >
      <section className="divide-y divide-secondary-100 overflow-hidden rounded-xl border border-secondary-200 bg-surface shadow-soft">
        {settings.map((setting) => (
          <div
            key={setting.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
          >
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">{setting.label}</p>
              <p className="text-sm text-ink-muted">{setting.description}</p>
            </div>

            {setting.type === 'toggle' ? (
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(setting.value)}
                onClick={() => updateSetting(setting.id, !setting.value)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                  setting.value ? 'bg-secondary-900' : 'bg-secondary-300'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-6 w-6 rounded-full bg-surface shadow transition ${
                    setting.value ? 'left-[22px]' : 'left-0.5'
                  }`}
                />
              </button>
            ) : (
              <input
                type={setting.type === 'number' ? 'number' : 'text'}
                value={String(setting.value)}
                onChange={(e) => updateSetting(setting.id, e.target.value)}
                className="h-10 w-full max-w-xs rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-secondary-900 focus:ring-1 focus:ring-secondary-900"
              />
            )}
          </div>
        ))}
      </section>
    </SuperAdminPageShell>
  )
}

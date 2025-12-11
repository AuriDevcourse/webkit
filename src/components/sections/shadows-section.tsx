import { useThemeConfig } from '@/features/theme/theme-provider'

const intensityOptions = ['none', 'soft'] as const

export function ShadowsSection() {
  const { config, updateSection } = useThemeConfig()
  const shadows = config.shadows

  const setIntensity = (value: (typeof intensityOptions)[number]) => {
    updateSection('shadows', (prev) => ({ ...prev, intensity: value }))
  }

  const toggleHoverOnly = () => {
    updateSection('shadows', (prev) => ({ ...prev, hoverOnly: !prev.hoverOnly }))
  }

  return (
    <div className="space-y-3 text-sm">
      <div className="space-y-1.5">
        <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Shadow intensity</p>
        <div className="grid grid-cols-2 gap-2">
          {intensityOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setIntensity(option)}
              className={`rounded-md border px-2 py-1.5 text-[10px] font-medium uppercase tracking-tight transition ${shadows.intensity === option ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-border/60 bg-white/70 text-foreground'}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 rounded-md border border-border/60 bg-white/90 p-3 text-sm cursor-pointer">
        <input type="checkbox" checked={shadows.hoverOnly} onChange={toggleHoverOnly} className="cursor-pointer" />
        <div>
          <p className="text-[11px] font-medium">Hover-only shadows</p>
          <p className="text-[10px] text-muted-foreground">
            Cards are flat by default, shadows appear on hover.
          </p>
        </div>
      </label>
    </div>
  )
}

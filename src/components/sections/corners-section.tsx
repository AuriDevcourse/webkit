import { useThemeConfig } from '@/features/theme/theme-provider'

const radiusPresets = [
  { label: 'None', value: 'none', cards: 0, buttons: 0, inputs: 0 },
  { label: 'Subtle', value: 'subtle', cards: 8, buttons: 8, inputs: 6 },
  { label: 'Pill', value: 'pill', cards: 16, buttons: 16, inputs: 12 },
] as const

const radiusKeys = [
  { key: 'cards', label: 'Cards', helper: 'Feature cards, testimonials, pricing blocks.' },
  { key: 'buttons', label: 'Buttons', helper: 'Primary/secondary CTAs and links.' },
  { key: 'inputs', label: 'Inputs', helper: 'Fields, dropdowns, chip groups.' },
] as const satisfies Array<{ key: keyof ReturnType<typeof useThemeConfig>['config']['radiuses']; label: string; helper: string }>

export function CornersSection() {
  const { config, updateSection } = useThemeConfig()
  const radiuses = config.radiuses

  const setRadiusValue = (key: typeof radiusKeys[number]['key'], value: number) => {
    updateSection('radiuses', (prev) => ({ ...prev, [key]: value }))
  }

  const setPresetLabel = (value: (typeof radiusPresets)[number]['value']) => {
    const preset = radiusPresets.find((p) => p.value === value)
    if (!preset) return
    
    updateSection('radiuses', () => ({
      label: value,
      cards: preset.cards,
      buttons: preset.buttons,
      inputs: preset.inputs,
    }))
  }

  return (
    <div className="space-y-3 text-sm">
      <div className="space-y-1.5">
        <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Radius style</p>
        <div className="grid grid-cols-3 gap-2">
          {radiusPresets.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => setPresetLabel(preset.value)}
              className={`rounded-md border px-2 py-1.5 text-[10px] font-medium uppercase tracking-tight transition ${radiuses.label === preset.value ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-border/60 bg-white/70 text-foreground'}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {radiusKeys.map(({ key, label }) => (
          <label key={key} className="space-y-1">
            <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</span>
            <div className="relative">
              <input
                type="number"
                min={0}
                max={40}
                step={2}
                className="w-full rounded-md border border-border/60 bg-muted/60 px-2 py-1.5 pr-7 text-[10px]"
                value={radiuses[key]}
                onChange={(event) => setRadiusValue(key, Number(event.target.value))}
              />
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">
                px
              </span>
            </div>
          </label>
        ))}
      </div>
    </div>
  )
}

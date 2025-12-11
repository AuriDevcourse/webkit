import { useThemeConfig } from '@/features/theme/theme-provider'

const iconStyles = [
  { label: 'Outline', value: 'outline', sample: 'outline' },
  { label: 'Filled', value: 'filled', sample: 'filled' },
  { label: 'Minimal', value: 'minimal', sample: 'minimal' },
] as const

export function IconsSection() {
  const { config, updateSection } = useThemeConfig()
  const icons = config.icons

  const setStyle = (value: (typeof iconStyles)[number]['value']) => {
    updateSection('icons', (prev) => ({ ...prev, style: value }))
  }

  return (
    <div className="space-y-4 text-sm">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Icon style</p>
        <div className="grid grid-cols-3 gap-3">
          {iconStyles.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setStyle(option.value)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium uppercase tracking-wide transition ${icons.style === option.value ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-border/60 bg-white/70 text-foreground'}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Icons use Lucide library. Style controls stroke width and fill.
      </p>
    </div>
  )
}

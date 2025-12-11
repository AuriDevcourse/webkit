import { useThemeConfig } from '@/features/theme/theme-provider'
import { AlignCenter, AlignLeft } from 'lucide-react'

const widthOptions = [
  { label: 'Full width', value: 'full', helper: 'Stretches to viewport edges with generous padding.' },
  { label: 'Boxed', value: 'boxed', helper: 'Uses a max-width container for a structured layout.' },
] as const

const alignmentOptions = [
  {
    label: 'Left-aligned',
    value: 'left',
    helper: 'Anchors content to the left, useful for editorial flows.',
    icon: AlignLeft,
  },
  {
    label: 'Centered',
    value: 'center',
    helper: 'Balances sections for modern marketing pages.',
    icon: AlignCenter,
  },
] as const

export function LayoutSection() {
  const { config, updateSection } = useThemeConfig()
  const layout = config.layout

  const updateLayout = <K extends keyof typeof layout>(key: K, value: (typeof layout)[K]) => {
    updateSection('layout', (prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6 text-sm">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Page width</p>
        <div className="space-y-3 rounded-lg border border-border/60 bg-white/80 p-4">
          {widthOptions.map((option) => (
            <label key={option.value} className="flex items-start gap-3">
              <input
                type="radio"
                name="page-width"
                value={option.value}
                checked={layout.width === option.value}
                onChange={() => updateLayout('width', option.value)}
                className="mt-1"
              />
              <div>
                <p className="font-medium">{option.label}</p>
                <p className="text-xs text-muted-foreground">{option.helper}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Alignment</p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {alignmentOptions.map((option) => {
            const Icon = option.icon
            const selected = layout.alignment === option.value
            return (
              <button
                type="button"
                key={option.value}
                onClick={() => updateLayout('alignment', option.value)}
                className={`flex items-center gap-3 rounded-lg border p-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${selected ? 'border-primary bg-primary/5 shadow-sm' : 'border-border/60 bg-white/70'}`}
                aria-pressed={selected}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${selected ? 'bg-primary/10 text-primary' : 'bg-white text-muted-foreground'}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-medium">{option.label}</p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

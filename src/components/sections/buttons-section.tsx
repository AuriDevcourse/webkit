import { useThemeConfig } from '@/features/theme/theme-provider'

const buttonStyleOptions = [
  { label: 'Filled', value: 'filled', helper: 'Filled CTA button using the primary color.' },
  { label: 'Tonal', value: 'tonal', helper: 'Filled with secondary container color.' },
  { label: 'Outlined', value: 'outlined', helper: 'Transparent fill with a bold outline.' },
] as const

const buttonShapeOptions = [
  { label: 'None', value: 'none', helper: 'Completely sharp corners (0px).' },
  { label: 'Soft', value: 'soft', helper: '8–12px radiuses for approachable designs.' },
  { label: 'Pill', value: 'pill', helper: 'Fully rounded for playful or modern brands.' },
] as const

const hoverOptions = [
  { label: 'Darken', value: 'darken', helper: 'Dim fill by ~8% on hover.' },
  { label: 'Lighten', value: 'lighten', helper: 'Slightly brighten the fill on hover.' },
  { label: 'Shadow', value: 'shadow', helper: 'Add a soft drop shadow on hover.' },
  { label: 'Scale', value: 'scale', helper: 'Slightly scale up on hover.' },
  { label: 'Slide Arrow', value: 'slide-arrow', helper: 'Text and arrow slide on hover.' },
  { label: 'Glow', value: 'glow', helper: 'Gradient border glow on hover.' },
] as const

const shapeRadius: Record<(typeof buttonShapeOptions)[number]['value'], string> = {
  none: '0px',
  soft: '12px',
  pill: '999px',
}

export function ButtonsSection() {
  const { config, updateSection } = useThemeConfig()
  const { buttons } = config
  const colors = config.colors

  const updateButtons = <K extends keyof typeof buttons>(key: K, value: (typeof buttons)[K]) => {
    updateSection('buttons', (prev) => ({ ...prev, [key]: value }))
  }

  const previewStyles: React.CSSProperties = {
    borderRadius: shapeRadius[buttons.shape],
    padding: '0.8rem 1.6rem',
    fontSize: '0.85rem',
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: colors.primary,
    color: '#ffffff', // White text on filled buttons
    backgroundColor: colors.primary,
  }

  if (buttons.style === 'filled') {
    // Already set as default - filled with primary color
  } else if (buttons.style === 'tonal') {
    // Lighter version of secondary color for tonal buttons
    previewStyles.backgroundColor = colors.accent
    previewStyles.borderColor = colors.accent
    previewStyles.color = colors.text
  } else if (buttons.style === 'outlined') {
    previewStyles.backgroundColor = 'transparent'
    previewStyles.color = colors.primary
  }

  const hoverClass = buttons.hover === 'darken' 
    ? 'hover:brightness-90' 
    : buttons.hover === 'lighten' 
    ? 'hover:brightness-110' 
    : buttons.hover === 'shadow'
    ? 'hover:shadow-lg'
    : buttons.hover === 'scale'
    ? 'hover:scale-105 active:scale-95'
    : buttons.hover === 'slide-arrow'
    ? 'group'
    : buttons.hover === 'glow'
    ? 'relative hover:scale-105'
    : 'hover:brightness-90'

  return (
    <div className="space-y-3 text-sm">
      <div className="space-y-1.5">
        <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Primary button preview</p>
        <div className="rounded-lg border border-border/60 bg-white/90 p-3">
          {buttons.hover === 'glow' ? (
            <div className="relative inline-block group">
              <button 
                type="button" 
                className={`transition-all duration-300 ${hoverClass}`}
                style={previewStyles}
              >
                <span className="relative z-10">Launch CTA</span>
              </button>
              <div 
                className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md"
                style={{ 
                  backgroundColor: colors.primary,
                  borderRadius: previewStyles.borderRadius,
                  filter: 'blur(8px)',
                  zIndex: -1
                }}
              />
            </div>
          ) : buttons.hover === 'slide-arrow' ? (
            <button 
              type="button" 
              className={`transition-all duration-200 ${hoverClass}`}
              style={previewStyles}
            >
              <span className="flex items-center gap-2">
                <span className="transition-all duration-200 group-hover:translate-x-1">Launch CTA</span>
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          ) : (
            <button 
              type="button" 
              className={`transition duration-200 ${hoverClass}`}
              style={previewStyles}
            >
              Launch CTA
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Button style</p>
          <div className="grid grid-cols-3 gap-2">
            {buttonStyleOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateButtons('style', option.value)}
                className={`rounded-md border px-2 py-1.5 text-[10px] font-medium uppercase tracking-tight transition ${buttons.style === option.value ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-border/60 bg-white/70 text-foreground'}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Button shape</p>
          <div className="grid grid-cols-3 gap-2">
            {buttonShapeOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateButtons('shape', option.value)}
                className={`rounded-md border px-2 py-1.5 text-[10px] font-medium uppercase tracking-tight transition ${buttons.shape === option.value ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-border/60 bg-white/70 text-foreground'}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Hover behavior</p>
          <div className="grid grid-cols-2 gap-2">
            {hoverOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateButtons('hover', option.value)}
                className={`rounded-md border px-2 py-1.5 text-[10px] font-medium uppercase tracking-tight transition whitespace-nowrap overflow-hidden text-ellipsis ${buttons.hover === option.value ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-border/60 bg-white/70 text-foreground'}`}
                title={option.helper}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

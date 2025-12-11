import { useThemeConfig } from '@/features/theme/theme-provider'

const cardStyleOptions = [
  { label: 'Flat', value: 'flat', helper: 'Clean sections with minimal elevation.' },
  { label: 'Elevated', value: 'elevated', helper: 'Cards use subtle shadows to separate from background.' },
] as const

const backgroundPatternOptions = [
  { label: 'None', value: 'none', helper: 'Solid background color' },
  { label: 'Grid (Light)', value: 'grid-light', helper: 'Light grid pattern for light mode' },
  { label: 'Dots (Dark)', value: 'dots-dark', helper: 'Dotted pattern for dark backgrounds' },
  { label: 'Grid (Dark)', value: 'grid-dark', helper: 'Dark grid pattern' },
  { label: 'Circuit', value: 'circuit', helper: 'Tech-inspired circuit board pattern' },
  { label: 'Gradient Dots', value: 'gradient-dots', helper: 'Colorful gradient with dots' },
] as const

export function MetaSection() {
  const { config, updateSection } = useThemeConfig()
  const extras = config.extras

  const updateExtras = <K extends keyof typeof extras>(key: K, value: (typeof extras)[K]) => {
    updateSection('extras', (prev) => ({ ...prev, [key]: value }))
  }
  
  const randomizeGradient = () => {
    const randomColor = () => {
      const hue = Math.floor(Math.random() * 360)
      const saturation = 60 + Math.floor(Math.random() * 40) // 60-100%
      const lightness = 45 + Math.floor(Math.random() * 20) // 45-65%
      
      // Convert HSL to hex
      const h = hue / 360
      const s = saturation / 100
      const l = lightness / 100
      
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1
        if (t > 1) t -= 1
        if (t < 1/6) return p + (q - p) * 6 * t
        if (t < 1/2) return q
        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
        return p
      }
      
      let r, g, b
      if (s === 0) {
        r = g = b = l
      } else {
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s
        const p = 2 * l - q
        r = hue2rgb(p, q, h + 1/3)
        g = hue2rgb(p, q, h)
        b = hue2rgb(p, q, h - 1/3)
      }
      
      const toHex = (x: number) => {
        const hex = Math.round(x * 255).toString(16)
        return hex.length === 1 ? '0' + hex : hex
      }
      
      return `#${toHex(r)}${toHex(g)}${toHex(b)}`
    }
    
    const newColors = Array.from({ length: 8 }, () => randomColor())
    updateExtras('gradientColors', newColors)
  }

  return (
    <div className="space-y-5 text-sm">
      <label className="block">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">Project name</span>
        <input
          type="text"
          value={extras.projectName}
          onChange={(event) => updateExtras('projectName', event.target.value)}
          className="mt-2 w-full rounded-md border border-border/60 bg-white px-3 py-2"
          placeholder="e.g., Nova SaaS"
        />
      </label>

      <div className="rounded-lg border border-border/60 bg-white/80 p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Animated Background</p>
        <select
          value={extras.backgroundType || 'none'}
          onChange={(event) => updateExtras('backgroundType', event.target.value as 'none' | 'wavy' | 'retro-grid' | 'shooting-stars')}
          className="mt-2 w-full rounded-md border border-border/60 bg-white px-3 py-2 text-sm"
        >
          <option value="none">None</option>
          <option value="wavy">Wavy</option>
          <option value="retro-grid">Retro Grid</option>
          <option value="shooting-stars">Shooting Stars</option>
        </select>
        <p className="mt-1 text-xs text-muted-foreground">Choose an animated background effect</p>
        
        {extras.backgroundType !== 'none' && (
          <>
            <div className="mt-4">
              <label className="block text-xs font-medium text-muted-foreground">
                Background Opacity: {extras.backgroundOpacity}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={extras.backgroundOpacity || 50}
                onChange={(e) => updateExtras('backgroundOpacity', Number(e.target.value))}
                className="mt-2 w-full"
              />
            </div>
            
            <div className="mt-4">
              <label className="block text-xs font-medium text-muted-foreground mb-2">
                Overlay Color
              </label>
              <input
                type="color"
                value={extras.backgroundOverlay || '#000000'}
                onChange={(e) => updateExtras('backgroundOverlay', e.target.value)}
                className="w-full h-10 rounded border border-border/60 cursor-pointer"
              />
            </div>
          </>
        )}
      </div>

      <div className="rounded-lg border border-border/60 bg-white/80 p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Section dividers</p>
        <label className="mt-2 flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={extras.dividers}
            onChange={(event) => updateExtras('dividers', event.target.checked)}
          />
          <span>Add subtle divider lines between sections</span>
        </label>
      </div>

      <div className="rounded-lg border border-border/60 bg-white/80 p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Card style</p>
        <div className="mt-3 space-y-3">
          {cardStyleOptions.map((option) => (
            <label key={option.value} className="flex items-start gap-3">
              <input
                type="radio"
                name="card-style"
                checked={extras.cardStyle === option.value}
                onChange={() => updateExtras('cardStyle', option.value)}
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

      <div className="rounded-lg border border-border/60 bg-white/80 p-4">
        <p className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">Card transparency</p>
        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium">Background opacity</label>
              <span className="text-xs font-mono text-muted-foreground">{extras.cardOpacity}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={extras.cardOpacity}
              onChange={(e) => updateExtras('cardOpacity', parseInt(e.target.value))}
              className="w-full cursor-pointer"
              style={{ accentColor: 'hsl(var(--foreground))' }}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {extras.cardOpacity === 0 ? 'Border only, no background' : `${extras.cardOpacity}% opacity background`}
            </p>
          </div>
          
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium">Backdrop blur</label>
              <span className="text-xs font-mono text-muted-foreground">{extras.cardBlurAmount}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={extras.cardBlurAmount}
              onChange={(e) => updateExtras('cardBlurAmount', parseInt(e.target.value))}
              className="w-full cursor-pointer"
              style={{ accentColor: 'hsl(var(--foreground))' }}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {extras.cardBlurAmount === 0 ? 'No blur effect' : `${extras.cardBlurAmount}px blur (glassmorphism)`}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border/60 bg-white/80 p-4">
        <p className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">Card Background Pattern</p>
        <div className="grid grid-cols-2 gap-2">
          {backgroundPatternOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => updateExtras('backgroundPattern', option.value)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                extras.backgroundPattern === option.value
                  ? 'border-primary bg-primary/5 text-primary shadow-sm'
                  : 'border-border/60 bg-white/70 text-foreground hover:border-foreground/40'
              }`}
              title={option.helper}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {backgroundPatternOptions.find((opt) => opt.value === extras.backgroundPattern)?.helper}
        </p>
        
        {extras.backgroundPattern === 'gradient-dots' && (
          <button
            type="button"
            onClick={randomizeGradient}
            className="mt-3 w-full rounded-lg border border-border/60 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-foreground hover:bg-muted/40 transition"
          >
            🎲 Randomize Gradient Colors
          </button>
        )}
        
        {extras.backgroundPattern !== 'none' && (
          <div className="mt-4 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-medium">Pattern size</label>
                <span className="text-xs font-mono text-muted-foreground">{extras.backgroundPatternSize}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="200"
                value={extras.backgroundPatternSize}
                onChange={(e) => updateExtras('backgroundPatternSize', parseInt(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: 'hsl(var(--foreground))' }}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                {extras.backgroundPatternSize < 100 ? 'Smaller pattern' : extras.backgroundPatternSize > 100 ? 'Larger pattern' : 'Default size'}
              </p>
            </div>
            
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-medium">Pattern opacity</label>
                <span className="text-xs font-mono text-muted-foreground">{extras.backgroundPatternOpacity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={extras.backgroundPatternOpacity}
                onChange={(e) => updateExtras('backgroundPatternOpacity', parseInt(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: 'hsl(var(--foreground))' }}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                {extras.backgroundPatternOpacity === 0 ? 'Pattern hidden' : extras.backgroundPatternOpacity < 50 ? 'Subtle pattern' : extras.backgroundPatternOpacity > 80 ? 'Strong pattern' : 'Moderate pattern'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

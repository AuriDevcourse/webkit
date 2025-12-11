import { useState } from 'react'

import { useThemeConfig } from '@/features/theme/theme-provider'
import { cn } from '@/lib/utils'

type ColorKey = 'primary' | 'secondary' | 'accent' | 'background' | 'surface' | 'text'

const tonalStops = [
  { label: '50', shift: 0.92 },
  { label: '100', shift: 0.85 },
  { label: '200', shift: 0.75 },
  { label: '400', shift: 0.6 },
  { label: '600', shift: 0.45 },
  { label: '800', shift: 0.3 },
] as const

function hexToHsl(hex: string) {
  const normalized = hex.replace('#', '')
  const bigint = parseInt(normalized, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  const rNorm = r / 255
  const gNorm = g / 255
  const bNorm = b / 255
  const max = Math.max(rNorm, gNorm, bNorm)
  const min = Math.min(rNorm, gNorm, bNorm)
  let h = 0
  let s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case rNorm:
        h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0)
        break
      case gNorm:
        h = (bNorm - rNorm) / d + 2
        break
      default:
        h = (rNorm - gNorm) / d + 4
    }
    h /= 6
  }
  return { h, s, l }
}

function hslToHex(h: number, s: number, l: number) {
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }

  let r: number
  let g: number
  let b: number

  if (s === 0) {
    r = g = b = l
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1 / 3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1 / 3)
  }

  const toHex = (x: number) => {
    const hex = Math.round(x * 255).toString(16)
    return hex.length === 1 ? `0${hex}` : hex
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

function buildTonalPalette(hex: string) {
  const { h, s } = hexToHsl(hex)
  return tonalStops.map((stop) => ({
    label: stop.label,
    value: hslToHex(h, s, stop.shift),
  }))
}

// Define order of color fields
const colorFieldOrder: ColorKey[] = ['primary', 'secondary', 'accent', 'surface', 'background', 'text']

const colorFieldCopy: Record<ColorKey, { label: string; helper: string }> = {
  primary: {
    label: 'Primary',
    helper: 'Main CTAs, links, highlights.',
  },
  secondary: {
    label: 'Secondary',
    helper: 'Supporting actions and secondary buttons.',
  },
  accent: {
    label: 'Accent',
    helper: 'Use sparingly for emphasis or alerts.',
  },
  surface: {
    label: 'Surface',
    helper: 'Cards, panels. Slightly lighter than background.',
  },
  text: {
    label: 'Text',
    helper: 'Default body copy color.',
  },
  background: {
    label: 'Background',
    helper: 'Base page background. Surface is lighter.',
  },
}

type ColorsSectionProps = {
  previewMode?: 'light' | 'dark'
}

export function ColorsSection({ previewMode = 'light' }: ColorsSectionProps) {
  const { config, updateSection } = useThemeConfig()

  const colors = config.colors
  const isDark = previewMode === 'dark'

  const handleColorChange = (key: ColorKey, value: string) => {
    if (!value) return
    updateSection('colors', (prev) => ({ ...prev, [key]: value }))
  }

  const [activeColor, setActiveColor] = useState<ColorKey | null>(null)
  const [showGuidance, setShowGuidance] = useState(false)
  
  // Show adapted colors for dark mode
  const getDisplayColor = (key: ColorKey): string => {
    if (!isDark) return colors[key]
    
    // In dark mode, show how colors are adapted
    if (key === 'background') return '#121212' // Dark gray
    if (key === 'text') return '#e0e0e0' // Off-white
    if (key === 'surface') return '#1e1e1e' // Dark surface
    
    return colors[key] // Primary, secondary, accent stay the same
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 px-0.5">
        {colorFieldOrder.map((key) => {
          const field = colorFieldCopy[key]
          const isActive = activeColor === key

          return (
            <div
              key={key}
              className={cn(
                'rounded-xl border border-border/60 bg-white/80 p-5 transition hover:border-foreground/40',
                isActive ? 'ring-2 ring-foreground/60' : '',
              )}
            >
              <button
                type="button"
                className="flex w-full items-center gap-3 text-left"
                onClick={() => setActiveColor((prev: ColorKey | null) => (prev === key ? null : key))}
              >
                <div className="relative">
                  <div className="h-12 w-12 rounded-lg border border-border/60" style={{ backgroundColor: getDisplayColor(key) }} />
                  {isDark && getDisplayColor(key) !== colors[key] && (
                    <div className="absolute -right-1 -top-1 rounded-full bg-foreground px-1.5 py-0.5 text-[8px] font-bold text-background">
                      DARK
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                    <span className="font-semibold text-foreground">{field.label}</span>
                    <span className="font-mono text-[10px] text-muted-foreground/80">
                      {isDark && getDisplayColor(key) !== colors[key] ? getDisplayColor(key) : colors[key]}
                    </span>
                  </div>
                  <p className="text-[11px] leading-tight text-muted-foreground/80">{field.helper}</p>
                </div>
              </button>
              {isActive ? (
                <div className="mt-3 space-y-3">
                  {key === 'primary' ? (
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground"
                      onClick={() => {
                        const tonal = buildTonalPalette(colors.primary)
                        const tone = (label: string) => tonal.find((t) => t.label === label)?.value ?? colors.primary
                        updateSection('colors', (prev) => ({
                          ...prev,
                          secondary: tone('400'),
                          accent: tone('200'),
                          background: tone('50'),
                          surface: tone('100'),
                          text: tone('800'),
                        }))
                      }}
                    >
                      Apply Material palette
                    </button>
                  ) : null}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      aria-label={`${field.label} color picker`}
                      type="color"
                      value={colors[key]}
                      className="h-20 w-20 cursor-pointer rounded-md border border-border/60 bg-transparent"
                      onChange={(event) => handleColorChange(key, event.target.value)}
                    />
                    <input
                      aria-label={`${field.label} hex value`}
                      type="text"
                      autoFocus
                      value={colors[key]}
                      className="flex-1 rounded-md border border-border/60 bg-muted/40 px-2 py-2 font-mono text-xs uppercase tracking-wide"
                      onChange={(event) => handleColorChange(key, event.target.value)}
                    />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Tonal palette</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {buildTonalPalette(colors[key]).map((tone) => (
                        <button
                          key={tone.label}
                          type="button"
                          className="flex flex-col items-center text-[10px] text-muted-foreground focus:outline-none"
                          onClick={() => handleColorChange(key, tone.value)}
                        >
                          <span
                            className="h-8 w-8 rounded border border-border/60"
                            style={{ backgroundColor: tone.value }}
                            aria-label={`Apply ${tone.label} tone`}
                          />
                          <span className="mt-1 font-mono">{tone.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border border-dashed border-border/60 bg-muted/30 p-5 text-[11px] leading-snug text-muted-foreground break-words text-pretty whitespace-normal">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">Material Design guidance</p>
          <button
            type="button"
            className="text-[11px] font-semibold uppercase tracking-wide text-foreground underline"
            onClick={() => setShowGuidance((prev) => !prev)}
          >
            {showGuidance ? 'Hide tips' : 'Show tips'}
          </button>
        </div>
        <p className="mt-2">
          Build a tonal palette (50–900) from your key color to inform roles and contrast. Expand for key Material pointers.
        </p>
        {showGuidance ? (
          <>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <span className="font-semibold text-foreground">Role hierarchy</span> – primary carries brand, secondary/accent guide
                supporting actions, neutrals/surfaces keep layouts calm.
              </li>
              <li>
                <span className="font-semibold text-foreground">Usage balance</span> – keep accent coverage around 10–15% so primary
                and neutrals stay readable.
              </li>
              <li>
                <span className="font-semibold text-foreground">Legibility</span> – aim for 4.5:1 contrast for body copy (3:1 for large
                text) and re-check hover/disabled states.
              </li>
              <li>
                <span className="font-semibold text-foreground">Dark theme</span> – shift background/surface tones to 700–900 values while
                keeping vibrant primaries, then re-test contrast.
              </li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] font-semibold text-foreground">
              <a
                href="https://m2.material.io/design/color/the-color-system.html#tools-for-picking-colors"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Tonal palette builder
              </a>
              <a
                href="https://m2.material.io/design/color/applying-color-to-ui.html#usage"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Applying color to UI
              </a>
              <a
                href="https://m2.material.io/design/color/color-usage.html#hierarchy"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Color hierarchy
              </a>
              <a
                href="https://m2.material.io/design/color/text-legibility.html#legibility-standards"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Legibility standards
              </a>
              <a
                href="https://m2.material.io/design/color/dark-theme.html"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Dark theme tips
              </a>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}

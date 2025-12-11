import { useMemo, useState } from 'react'

import { useThemeConfig } from '@/features/theme/theme-provider'
import { cn } from '@/lib/utils'

const headingFontChoices = ['Inter', 'Space Grotesk', 'Clash Display', 'Archivo', 'Playfair Display']
const bodyFontChoices = ['Inter', 'Source Sans 3', 'Work Sans', 'Sora', 'IBM Plex Sans']
const weightOptions = ['normal', 'medium', 'bold'] as const
const headingScalePresets = {
  standard: { h1: '40px', h2: '32px', h3: '24px' },
  large: { h1: '48px', h2: '36px', h3: '28px' },
  editorial: { h1: '56px', h2: '40px', h3: '28px' },
}

type ScalePresetKey = keyof typeof headingScalePresets

// Material 3 Design typography system
// Based on Material Design 3 type scale: https://m3.material.io/styles/typography/type-scale-tokens
type FontCategory = 'sans-serif' | 'serif' | 'display'

const fontCategories: Record<string, FontCategory> = {
  'Inter': 'sans-serif',
  'Space Grotesk': 'sans-serif',
  'Clash Display': 'display',
  'Archivo': 'sans-serif',
  'Playfair Display': 'serif',
  'Source Sans 3': 'sans-serif',
  'Work Sans': 'sans-serif',
  'Sora': 'sans-serif',
  'IBM Plex Sans': 'sans-serif',
}

// Material 3 recommended body font pairings based on heading font category
const material3BodyFontPairings: Record<FontCategory, string> = {
  'sans-serif': 'Inter',
  'serif': 'Source Sans 3',
  'display': 'Work Sans',
}

// Material 3 type scale (based on 16px base)
const material3TypeScale = {
  displayLarge: '57px',    // Display Large
  displayMedium: '45px',   // Display Medium
  displaySmall: '36px',    // Display Small
  headlineLarge: '32px',   // Headline Large (H1)
  headlineMedium: '28px',  // Headline Medium (H2)
  headlineSmall: '24px',   // Headline Small (H3)
  bodyLarge: '16px',       // Body Large
  bodyMedium: '14px',      // Body Medium
}

// Material 3 weight recommendations
const material3Weights = {
  heading: 'bold' as const,
  body: 'normal' as const,
}

export function TypographySection() {
  const { config, updateSection } = useThemeConfig()
  const typography = config.typography
  const [activeFont, setActiveFont] = useState<'heading' | 'body' | null>(null)
  const [showGuidance, setShowGuidance] = useState(false)

  const activePreset = useMemo<ScalePresetKey | 'custom'>(() => {
    const entry = Object.entries(headingScalePresets).find(([, scale]) =>
      ['h1', 'h2', 'h3'].every((key) => scale[key as keyof typeof scale] === typography.headingScale[key as keyof typeof typography.headingScale]),
    )
    return entry ? (entry[0] as ScalePresetKey) : 'custom'
  }, [typography.headingScale])

  const updateTypography = <K extends keyof typeof typography>(key: K, value: (typeof typography)[K]) => {
    updateSection('typography', (prev) => ({ ...prev, [key]: value }))
  }

  const handlePresetChange = (presetKey: ScalePresetKey | 'custom') => {
    if (presetKey === 'custom') return
    updateTypography('headingScale', headingScalePresets[presetKey])
  }

  const handleScaleValueChange = (key: keyof typeof typography.headingScale, value: number) => {
    if (!value || value < 1) return
    updateTypography('headingScale', { ...typography.headingScale, [key]: `${value}px` })
  }

  const applyMaterial3Design = () => {
    const headingCategory = fontCategories[typography.headingFont] || 'sans-serif'
    const recommendedBodyFont = material3BodyFontPairings[headingCategory]
    
    updateSection('typography', () => ({
      headingFont: typography.headingFont,
      bodyFont: recommendedBodyFont,
      baseFontSize: 16,
      smallTextSize: 12,
      headingScale: {
        h1: material3TypeScale.headlineLarge,
        h2: material3TypeScale.headlineMedium,
        h3: material3TypeScale.headlineSmall,
      },
      headingWeight: material3Weights.heading,
      bodyWeight: material3Weights.body,
      headingLineHeight: 1.2,
      bodyLineHeight: 1.5,
    }))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3">
        {/* Heading Font Card */}
        <div
          className={cn(
            'rounded-xl border border-border/60 bg-white/80 p-4 transition hover:border-foreground/40',
            activeFont === 'heading' ? 'ring-2 ring-foreground/60' : '',
          )}
        >
          <button
            type="button"
            className="flex w-full items-center gap-3 text-left"
            onClick={() => setActiveFont((prev) => (prev === 'heading' ? null : 'heading'))}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-xs font-bold">
              Aa
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                <span className="font-semibold text-foreground">Heading Font</span>
                <span className="font-mono text-[10px] text-muted-foreground/80">{typography.headingFont}</span>
              </div>
              <p className="text-[11px] leading-tight text-muted-foreground/80">
                Used for H1–H6, hero, and major headings.
              </p>
            </div>
          </button>
          {activeFont === 'heading' ? (
            <div className="mt-3 space-y-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground transition hover:bg-muted"
                onClick={applyMaterial3Design}
              >
                Apply M3 Typography
              </button>
              <select
                className="w-full rounded-md border border-border/60 bg-muted/40 px-3 py-2 text-sm"
                value={typography.headingFont}
                onChange={(event) => updateTypography('headingFont', event.target.value)}
              >
                {headingFontChoices.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-3">
                <label className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Heading weight</span>
                  <select
                    className="w-full rounded-md border border-border/60 bg-muted/40 px-2 py-2 text-xs"
                    value={typography.headingWeight}
                    onChange={(event) => updateTypography('headingWeight', event.target.value as (typeof weightOptions)[number])}
                  >
                    {weightOptions.map((weight) => (
                      <option key={weight} value={weight}>
                        {weight}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Line height</span>
                  <div className="relative">
                    <input
                      type="number"
                      min={1}
                      max={2}
                      step={0.1}
                      className="w-full rounded-md border border-border/60 bg-muted/60 px-2 py-1.5 text-xs"
                      value={typography.headingLineHeight}
                      onChange={(event) => updateTypography('headingLineHeight', Number(event.target.value))}
                    />
                  </div>
                </label>
                <label className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Scale preset</span>
                  <select
                    value={activePreset}
                    className="w-full rounded-md border border-border/60 bg-muted/40 px-2 py-2 text-xs"
                    onChange={(event) => handlePresetChange(event.target.value as ScalePresetKey | 'custom')}
                  >
                    <option value="custom">Custom</option>
                    {Object.keys(headingScalePresets).map((preset) => (
                      <option key={preset} value={preset}>
                        {preset}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-wide text-muted-foreground">Heading sizes</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['h1', 'h2', 'h3'] as const).map((heading) => {
                    const currentValue = parseInt(typography.headingScale[heading]) || 0
                    return (
                      <label key={heading} className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{heading.toUpperCase()}</span>
                        <div className="relative">
                          <input
                            type="number"
                            min={8}
                            max={120}
                            step={1}
                            className="w-full rounded-md border border-border/60 bg-muted/60 px-2 py-1.5 pr-7 text-xs"
                            value={currentValue}
                            onChange={(event) => handleScaleValueChange(heading, Number(event.target.value))}
                          />
                          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">
                            px
                          </span>
                        </div>
                      </label>
                    )
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Body Font Card */}
        <div
          className={cn(
            'rounded-xl border border-border/60 bg-white/80 p-4 transition hover:border-foreground/40',
            activeFont === 'body' ? 'ring-2 ring-foreground/60' : '',
          )}
        >
          <button
            type="button"
            className="flex w-full items-center gap-3 text-left"
            onClick={() => setActiveFont((prev) => (prev === 'body' ? null : 'body'))}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-xs">
              Aa
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                <span className="font-semibold text-foreground">Body Font</span>
                <span className="font-mono text-[10px] text-muted-foreground/80">{typography.bodyFont} · {typography.baseFontSize}px / {typography.smallTextSize}px</span>
              </div>
              <p className="text-[11px] leading-tight text-muted-foreground/80">
                Paragraphs, captions, and UI text.
              </p>
            </div>
          </button>
          {activeFont === 'body' ? (
            <div className="mt-3 space-y-3">
              <select
                className="w-full rounded-md border border-border/60 bg-muted/40 px-3 py-2 text-sm"
                value={typography.bodyFont}
                onChange={(event) => updateTypography('bodyFont', event.target.value)}
              >
                {bodyFontChoices.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Body weight</span>
                    <select
                      className="w-full rounded-md border border-border/60 bg-muted/40 px-2 py-2 text-xs"
                      value={typography.bodyWeight}
                      onChange={(event) => updateTypography('bodyWeight', event.target.value as (typeof weightOptions)[number])}
                    >
                      {weightOptions.map((weight) => (
                        <option key={weight} value={weight}>
                          {weight}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Line height</span>
                    <div className="relative">
                      <input
                        type="number"
                        min={1}
                        max={2}
                        step={0.1}
                        className="w-full rounded-md border border-border/60 bg-muted/60 px-2 py-1.5 text-xs"
                        value={typography.bodyLineHeight}
                        onChange={(event) => updateTypography('bodyLineHeight', Number(event.target.value))}
                      />
                    </div>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Base size</span>
                    <div className="relative">
                      <input
                        type="number"
                        min={14}
                        max={20}
                        step={1}
                        className="w-full rounded-md border border-border/60 bg-muted/60 px-2 py-1.5 pr-7 text-xs"
                        value={typography.baseFontSize}
                        onChange={(event) => updateTypography('baseFontSize', Number(event.target.value))}
                      />
                      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">
                        px
                      </span>
                    </div>
                  </label>
                  <label className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Small size</span>
                    <div className="relative">
                      <input
                        type="number"
                        min={10}
                        max={14}
                        step={1}
                        className="w-full rounded-md border border-border/60 bg-muted/60 px-2 py-1.5 pr-7 text-xs"
                        value={typography.smallTextSize}
                        onChange={(event) => updateTypography('smallTextSize', Number(event.target.value))}
                      />
                      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">
                        px
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-border/60 bg-muted/30 p-4 text-[11px] leading-relaxed text-muted-foreground whitespace-normal break-words text-pretty">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">Material Design typography guidance</p>
          <button
            type="button"
            className="text-[11px] font-semibold uppercase tracking-wide text-foreground underline"
            onClick={() => setShowGuidance((prev) => !prev)}
          >
            {showGuidance ? 'Hide tips' : 'Show tips'}
          </button>
        </div>
        <p className="mt-2">
          Material Design typography uses a type scale to create visual hierarchy and readability. Expand for key typography principles and best practices.
        </p>
        {showGuidance ? (
          <>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <span className="font-semibold text-foreground">Type scale</span> – Use a consistent scale ratio (e.g., 1.25 or 1.333) to create harmonious size relationships between H1, H2, H3, body, and small text.
              </li>
              <li>
                <span className="font-semibold text-foreground">Font pairing</span> – Pair a display/serif heading font with a clean sans-serif body font, or use the same font family with different weights for cohesion.
              </li>
              <li>
                <span className="font-semibold text-foreground">Line height</span> – Headings typically use 1.1-1.3 for tight, impactful spacing. Body text uses 1.4-1.6 for comfortable reading. Adjust based on font size and line length.
              </li>
              <li>
                <span className="font-semibold text-foreground">Font weights</span> – Use bold (700) for headings to create hierarchy. Body text works best at normal (400) or medium (500) for readability.
              </li>
              <li>
                <span className="font-semibold text-foreground">Responsive sizing</span> – Scale down heading sizes on mobile (H1: 32-40px desktop → 24-28px mobile) while keeping body text at 16px minimum for legibility.
              </li>
              <li>
                <span className="font-semibold text-foreground">Measure (line length)</span> – Optimal reading length is 50-75 characters per line. Use max-width or padding to prevent overly long lines on wide screens.
              </li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] font-semibold text-foreground">
              <a
                href="https://m3.material.io/styles/typography/overview"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Material 3 Typography
              </a>
              <a
                href="https://m3.material.io/styles/typography/type-scale-tokens"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Type scale tokens
              </a>
              <a
                href="https://m2.material.io/design/typography/the-type-system.html"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Type system
              </a>
              <a
                href="https://m2.material.io/design/typography/understanding-typography.html#readability"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Readability
              </a>
              <a
                href="https://fonts.google.com/knowledge/choosing_type/pairing_typefaces"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Font pairing guide
              </a>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}

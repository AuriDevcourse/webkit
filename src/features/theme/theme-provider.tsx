import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react'
import type { ThemeConfig } from '@/types/theme'

const STORAGE_KEY = 'webkit-theme-config'

const defaultConfig: ThemeConfig = {
  colors: {
    primary: '#2563eb',
    secondary: '#0ea5e9',
    accent: '#f97316',
    background: '#f1f5f9',
    surface: '#f8fafc',
    text: '#0f172a',
    neutrals: ['#0f172a', '#1e293b', '#475569', '#94a3b8', '#cbd5f5'],
  },
  typography: {
    headingFont: 'Inter',
    bodyFont: 'Inter',
    baseFontSize: 16,
    smallTextSize: 12,
    headingScale: {
      h1: '40px',
      h2: '32px',
      h3: '24px',
    },
    headingWeight: 'bold',
    bodyWeight: 'medium',
    headingLineHeight: 1.2,
    bodyLineHeight: 1.5,
  },
  layout: {
    width: 'boxed',
    maxWidth: 1440,
    alignment: 'center',
    sectionSpacing: 'medium',
    horizontalPadding: 'comfortable',
  },
  radiuses: {
    cards: 8,
    buttons: 8,
    inputs: 6,
    label: 'subtle',
  },
  shadows: {
    intensity: 'soft',
    hoverOnly: false,
  },
  buttons: {
    style: 'filled',
    shape: 'pill',
    hover: 'shadow',
  },
  icons: {
    library: 'lucide',
    style: 'outline',
    usageNotes: 'Use for navigation, feature cards, and key CTAs.',
  },
  extras: {
    dividers: true,
    cardStyle: 'elevated',
    cardOpacity: 100,
    cardBlurAmount: 0,
    backgroundPattern: 'none',
    backgroundPatternSize: 100,
    backgroundPatternOpacity: 100,
    gradientColors: ['#ff0000', '#ffa500', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#4b0082', '#ff1493'],
    vibe: 'startup',
    projectName: 'New Website',
    backgroundType: 'none',
    backgroundOpacity: 50,
    backgroundOverlay: '#000000',
    visibleComponents: {
      navbar: true,
      hero: true,
      buttons: true,
      cards: true,
      typography: true,
      icons: true,
      forms: true,
      textInputs: true,
      rangeSliders: true,
      checkboxes: true,
      faq: true,
      imageGallery: true,
      searchBar: true,
      contentWithImage: true,
      dateTimePickers: true,
      stats: true,
      footer: true,
    },
  },
}

export type ThemeContextValue = {
  config: ThemeConfig
  updateConfig: (updater: (prev: ThemeConfig) => ThemeConfig) => void
  setSection: <K extends keyof ThemeConfig>(section: K, value: ThemeConfig[K]) => void
  updateSection: <K extends keyof ThemeConfig>(
    section: K,
    updater: (prev: ThemeConfig[K]) => ThemeConfig[K],
  ) => void
  resetConfig: () => void
}

const ThemeConfigContext = createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<ThemeConfig>(() => {
    // Load from localStorage on initial mount
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (error) {
      console.error('Failed to load theme config from localStorage:', error)
    }
    return defaultConfig
  })

  // Save to localStorage whenever config changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
    } catch (error) {
      console.error('Failed to save theme config to localStorage:', error)
    }
  }, [config])

  const updateConfig = useCallback((updater: (prev: ThemeConfig) => ThemeConfig) => {
    setConfig((prev) => updater(prev))
  }, [])

  const setSection = useCallback(<K extends keyof ThemeConfig>(section: K, value: ThemeConfig[K]) => {
    setConfig((prev) => ({ ...prev, [section]: value }))
  }, [])

  const updateSection = useCallback(
    <K extends keyof ThemeConfig>(section: K, updater: (prev: ThemeConfig[K]) => ThemeConfig[K]) => {
      setConfig((prev) => ({ ...prev, [section]: updater(prev[section]) }))
    },
    [],
  )

  const resetConfig = useCallback(() => {
    setConfig(defaultConfig)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const value = useMemo<ThemeContextValue>(
    () => ({ config, updateConfig, setSection, updateSection, resetConfig }),
    [config, updateConfig, setSection, updateSection, resetConfig],
  )

  return <ThemeConfigContext.Provider value={value}>{children}</ThemeConfigContext.Provider>
}

export function useThemeConfig() {
  const ctx = useContext(ThemeConfigContext)
  if (!ctx) {
    throw new Error('useThemeConfig must be used within ThemeProvider')
  }
  return ctx
}

export const defaultTheme = defaultConfig

export type ColorPalette = {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  text: string
  neutrals?: string[]
}

export type TypographyScale = {
  h1: string
  h2: string
  h3: string
}

export type TypographyConfig = {
  headingFont: string
  bodyFont: string
  baseFontSize: number
  smallTextSize: number
  headingScale: TypographyScale
  headingWeight: 'normal' | 'medium' | 'bold'
  bodyWeight: 'normal' | 'medium' | 'bold'
  headingLineHeight: number
  bodyLineHeight: number
}

export type LayoutConfig = {
  width: 'full' | 'boxed'
  maxWidth: number
  alignment: 'left' | 'center'
  sectionSpacing: 'compact' | 'medium' | 'spacious'
  horizontalPadding: 'none' | 'comfortable' | 'wide'
}

export type RadiusScale = {
  cards: number
  buttons: number
  inputs: number
  label: 'none' | 'subtle' | 'pill'
}

export type ShadowConfig = {
  intensity: 'none' | 'soft'
  hoverOnly: boolean
}

export type ButtonConfig = {
  style: 'filled' | 'tonal' | 'outlined'
  shape: 'none' | 'soft' | 'pill'
  hover: 'darken' | 'lighten' | 'shadow' | 'scale' | 'slide-arrow' | 'glow'
}

export type IconConfig = {
  library: 'lucide' | 'heroicons' | 'phosphor'
  style: 'outline' | 'filled' | 'minimal'
  usageNotes: string
}

export type ComponentVisibility = {
  navbar: boolean
  hero: boolean
  buttons: boolean
  cards: boolean
  typography: boolean
  icons: boolean
  forms: boolean
  textInputs: boolean
  rangeSliders: boolean
  checkboxes: boolean
  faq: boolean
  imageGallery: boolean
  searchBar: boolean
  contentWithImage: boolean
  dateTimePickers: boolean
  stats: boolean
  footer: boolean
}

export type ExtrasConfig = {
  dividers: boolean
  cardStyle: 'flat' | 'elevated'
  cardOpacity: number // 0-100
  cardBlurAmount: number // 0-50 (px)
  backgroundPattern: 'none' | 'grid-light' | 'dots-dark' | 'grid-dark' | 'circuit' | 'gradient-dots'
  backgroundPatternSize: number // 50-200 (percentage)
  backgroundPatternOpacity: number // 0-100 (percentage)
  gradientColors: string[] // Array of hex colors for gradient-dots pattern
  vibe: 'corporate' | 'startup' | 'playful' | 'minimal' | 'editorial'
  projectName: string
  visibleComponents: ComponentVisibility
  backgroundType: 'none' | 'wavy' | 'retro-grid' | 'shooting-stars'
  backgroundOpacity: number // 0-100
  backgroundOverlay: string // hex color for overlay
}

export type ThemeConfig = {
  colors: ColorPalette
  typography: TypographyConfig
  layout: LayoutConfig
  radiuses: RadiusScale
  shadows: ShadowConfig
  buttons: ButtonConfig
  icons: IconConfig
  extras: ExtrasConfig
}

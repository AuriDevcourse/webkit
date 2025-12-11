import { useMemo, useState } from 'react'
import { getBackgroundPattern } from '@/lib/background-patterns'
import { 
  AlertCircle, 
  Bell, 
  Calendar, 
  CheckCircle2, 
  ChevronLeft,
  ChevronRight,
  Clock, 
  Download, 
  Filter, 
  Folder, 
  Heart, 
  Home, 
  Mail, 
  Search, 
  Settings, 
  Shield, 
  Sparkles, 
  Star, 
  Target, 
  Upload, 
  Users, 
  Zap 
} from 'lucide-react'
import { WavyBackground, RetroGrid, ShootingStars } from '@/components/backgrounds'
import { useThemeConfig } from '@/features/theme/theme-provider'
import { cn } from '@/lib/utils'

// Import images from assets
import img1 from '@/assets/pexels-colour-creation-28649-112811.jpg'
import img2 from '@/assets/pexels-freestockpro-1540000.jpg'
import img3 from '@/assets/pexels-jagheterjohann-1254140.jpg'
import img4 from '@/assets/pexels-mccutcheon-1209843.jpg'
import img5 from '@/assets/pexels-pixabay-47547.jpg'
import img6 from '@/assets/pexels-pixabay-53435.jpg'
import img7 from '@/assets/pexels-pixabay-68507.jpg'
import img8 from '@/assets/pexels-sebastian-189349.jpg'
import img9 from '@/assets/pexels-the-trvlr-1731660.jpg'

const spacingStacks = {
  compact: 'space-y-8 md:space-y-10',
  medium: 'space-y-12 md:space-y-14',
  spacious: 'space-y-14 md:space-y-18',
} as const

const hoverBehaviors = {
  darken: 'transition duration-200 hover:brightness-90',
  lighten: 'transition duration-200 hover:brightness-110',
  shadow: 'transition duration-200 hover:shadow-lg',
  scale: 'transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95',
  'slide-arrow': 'group transition-all duration-500',
  'circle-fill': 'group relative overflow-hidden transition-all duration-700 ease-in-out hover:scale-105 active:scale-95',
  'rotate-icon': 'group transition-all duration-700 ease-in-out active:scale-95',
  glow: 'group relative transition-transform duration-300 ease-in-out hover:scale-105',
} as const

const horizontalPaddingValues = {
  none: 0,
  comfortable: 32,
  wide: 56,
} as const

const buttonShape = {
  none: 'rounded-none',
  sharp: 'rounded-none',
  soft: 'rounded-lg',
  pill: 'rounded-full',
}

const shadowTokens = {
  none: 'none',
  soft: '0 12px 30px rgba(15, 23, 42, 0.08)',
  medium: '0 18px 40px rgba(15, 23, 42, 0.12)',
  strong: '0 25px 60px rgba(15, 23, 42, 0.18)',
}

type PreviewPalette = {
  background: string
  surface: string
  card: string
  text: string
  border: string
  muted: string
}

type PreviewCanvasProps = {
  mode?: 'light' | 'dark'
  showGradient?: boolean
  mobilePreview?: boolean
}

export function PreviewCanvas({ mode = 'light', showGradient = false, mobilePreview = false }: PreviewCanvasProps) {
  const { config } = useThemeConfig()
  const { colors, layout, typography, buttons, shadows, extras } = config
  const isDark = mode === 'dark'
  
  // Mobile-optimized typography scaling
  const getMobileHeadingSize = (size: string) => {
    if (!mobilePreview) return size
    const numSize = parseInt(size)
    return `${Math.max(numSize * 0.75, 20)}px` // Scale down to 75%, min 20px
  }
  
  // Generate random gradient colors - memoized so it only changes when showGradient toggles
  const randomGradient = useMemo(() => {
    return `linear-gradient(135deg, 
      hsl(${Math.random() * 360}, 70%, 60%) 0%, 
      hsl(${Math.random() * 360}, 70%, 50%) 50%, 
      hsl(${Math.random() * 360}, 70%, 60%) 100%
    )`
  }, [showGradient])

  // Helper function to desaturate colors for dark mode
  const desaturateColor = (hex: string, amount: number = 0.3): string => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    
    const gray = (r + g + b) / 3
    const newR = Math.round(r + (gray - r) * amount)
    const newG = Math.round(g + (gray - g) * amount)
    const newB = Math.round(b + (gray - b) * amount)
    
    return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`
  }

  const palette: PreviewPalette = isDark
    ? {
        background: '#121212', // Dark gray instead of pure black
        surface: '#1e1e1e',
        card: '#252525',
        text: '#e0e0e0', // Off-white instead of pure white
        border: 'rgba(224, 224, 224, 0.3)', // 1px with 0.3 opacity
        muted: 'rgba(224, 224, 224, 0.6)',
      }
    : {
        background: colors.background,
        surface: colors.surface,
        card: '#ffffff',
        text: colors.text,
        border: 'rgba(15, 23, 42, 0.3)', // 1px with 0.3 opacity
        muted: 'rgba(15, 23, 42, 0.6)',
      }

  const stackClass = spacingStacks[layout.sectionSpacing]
  const alignClass = layout.alignment === 'center' ? 'items-center text-center' : 'items-start text-left'
  const hoverClass = hoverBehaviors[buttons.hover]
  const buttonShapeClass = buttonShape[buttons.shape]
  
  // In dark mode, use subtle highlights instead of shadows
  const cardShadow = isDark 
    ? 'none' // No shadows in dark mode
    : (extras.cardStyle === 'elevated' ? shadowTokens[shadows.intensity] : 'none')
  
  const cardBorder = isDark
    ? '1px solid rgba(224, 224, 224, 0.15)' // Subtle highlight border in dark mode
    : '1px solid rgba(15, 23, 42, 0.1)'
    
  const showHoverShadow = shadows.hoverOnly
  const isBoxed = layout.width === 'boxed'

  // Helper function to get card background with opacity and blur
  const getCardBackground = (baseColor: string, includePattern: boolean = false): React.CSSProperties => {
    const hex = baseColor.replace('#', '')
    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    
    const styles: React.CSSProperties = {
      backgroundColor: `rgba(${r}, ${g}, ${b}, ${extras.cardOpacity / 100})`,
      position: 'relative',
      isolation: 'isolate',
    }
    
    // Only add pattern if includePattern is true
    if (includePattern) {
      Object.assign(styles, getBackgroundPattern(extras.backgroundPattern, extras.backgroundPatternSize, extras.backgroundPatternOpacity, extras.gradientColors))
    }
    
    if (extras.cardBlurAmount > 0) {
      styles.backdropFilter = `blur(${extras.cardBlurAmount}px)`
      styles.WebkitBackdropFilter = `blur(${extras.cardBlurAmount}px)`
    }
    
    return styles
  }

  const maxWidthStyle = mobilePreview
    ? { maxWidth: '375px', marginInline: 'auto', width: '100%' }
    : isBoxed
    ? { maxWidth: `${layout.maxWidth}px`, marginInline: 'auto', width: '100%' }
    : { maxWidth: '100%', width: '100%' }

  const buttonShapeRadius: Record<typeof buttons.shape, string> = {
    none: '0px',
    sharp: '4px',
    soft: '12px',
    pill: '999px',
  }

  const getButtonStyles = (isPrimary: boolean = true): React.CSSProperties => {
    const baseColor = isPrimary ? colors.primary : colors.secondary
    const baseStyles: React.CSSProperties = {
      borderRadius: buttonShapeRadius[buttons.shape],
      borderWidth: '2px',
      borderStyle: 'solid',
    }

    if (buttons.style === 'filled') {
      return {
        ...baseStyles,
        backgroundColor: baseColor,
        color: '#ffffff', // White text on filled buttons
        borderColor: baseColor,
      }
    } else if (buttons.style === 'tonal') {
      return {
        ...baseStyles,
        backgroundColor: colors.accent,
        color: colors.text,
        borderColor: colors.accent,
      }
    } else if (buttons.style === 'elevated') {
      return {
        ...baseStyles,
        backgroundColor: palette.surface,
        color: baseColor,
        borderColor: palette.surface,
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
      }
    } else if (buttons.style === 'outlined') {
      return {
        ...baseStyles,
        backgroundColor: 'transparent',
        color: baseColor,
        borderColor: baseColor,
      }
    } else { // text
      return {
        ...baseStyles,
        backgroundColor: 'transparent',
        color: baseColor,
        borderColor: 'transparent',
      }
    }
  }

  const commonButtonClass = cn(
    mobilePreview ? 'px-4 py-2.5 text-xs font-semibold uppercase tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2' : 'px-5 py-3 text-sm font-semibold uppercase tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    buttonShapeClass,
    hoverClass,
  )

  const dividerClass = extras.dividers ? 'border-t border-border/60 pt-10' : ''
  const containerPadding = horizontalPaddingValues[layout.horizontalPadding]
  const horizontalPadding = `clamp(${containerPadding / 2}px, 3vw, ${containerPadding}px)`
  const verticalPadding = 'clamp(32px, 5vw, 72px)'
  
  // Add visible padding when in boxed mode to show the difference
  const sectionPaddingClass = isBoxed ? 'px-6 sm:px-8 lg:px-12' : 'px-0'
  
  // Get visible components with fallback for backward compatibility
  const visible = extras.visibleComponents || {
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
  }

  return (
    <section 
      className={cn('flex flex-1 flex-col py-6 sm:py-8 relative overflow-hidden', sectionPaddingClass)}
      style={{ 
        position: 'relative',
        isolation: 'isolate',
      }}
    >
      {/* Static background layer behind the container */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
          backgroundImage: showGradient 
            ? randomGradient
            : isDark 
              ? `
                repeating-linear-gradient(45deg, #1a1a1a 0px, #1a1a1a 40px, #2d2d2d 40px, #2d2d2d 80px),
                linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)
              `
              : `
                repeating-linear-gradient(45deg, #f5f5f5 0px, #f5f5f5 40px, #e8e8e8 40px, #e8e8e8 80px),
                linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)
              `,
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
        }}
      />
      <div
        className="mx-auto flex w-full flex-1 flex-col rounded-2xl border shadow-md overflow-hidden relative"
        style={{
          ...maxWidthStyle,
          borderColor: colors.primary,
          boxShadow: `0 0 0 1px ${colors.primary} inset`,
          backgroundColor: extras.backgroundType === 'none' 
            ? (showGradient 
              ? (isDark ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.7)')
              : (isDark ? '#121212' : colors.background))
            : 'transparent',
          zIndex: 1,
          position: 'relative',
        }}
      >
        {/* Animated backgrounds inside the container */}
        {extras.backgroundType !== 'none' && (
          <div 
            className="absolute inset-0 z-0"
            style={{ 
              opacity: (extras.backgroundOpacity || 50) / 100,
            }}
          >
            {extras.backgroundType === 'wavy' && (
              <WavyBackground
                containerClassName="absolute inset-0"
                colors={[colors.primary, colors.secondary, colors.accent]}
                backgroundFill={isDark ? '#121212' : colors.background}
              />
            )}
            {extras.backgroundType === 'retro-grid' && (
              <RetroGrid 
                className="absolute inset-0"
                lineColor={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.3)'}
              />
            )}
            {extras.backgroundType === 'shooting-stars' && (
              <ShootingStars
                className="absolute inset-0"
                starColor={colors.primary}
                trailColor={colors.secondary}
                minSpeed={15}
                maxSpeed={35}
              />
            )}
            {/* Overlay color */}
            <div 
              className="absolute inset-0 pointer-events-none mix-blend-overlay"
              style={{ 
                backgroundColor: extras.backgroundOverlay || '#000000',
                opacity: 0.1,
              }}
            />
          </div>
        )}
        <div
          className={cn('flex flex-1 flex-col', stackClass)}
          style={{
            color: palette.text,
            fontFamily: typography.bodyFont,
            paddingInline: horizontalPadding,
            paddingBlock: verticalPadding,
          }}
        >
          {visible.navbar && (
            <PreviewNavbar
              config={config}
              buttonClass={commonButtonClass}
              buttonShapeClass={buttonShapeClass}
              getButtonStyles={getButtonStyles}
              getCardBackground={getCardBackground}
              palette={palette}
              mobilePreview={mobilePreview}
            />
          )}

          {visible.hero && (
            <div className={cn(dividerClass)}>
              <PreviewHero
              config={config}
              alignClass={alignClass}
              buttonClass={commonButtonClass}
              buttonShapeClass={buttonShapeClass}
              getButtonStyles={getButtonStyles}
              getCardBackground={getCardBackground}
              palette={palette}
              mobilePreview={mobilePreview}
              visible={{ typography: visible.typography, buttons: visible.buttons }}
              />
            </div>
          )}

          {visible.cards && (
            <div className={cn(dividerClass)}>
              <PreviewFeaturesGrid
              config={config}
              cardShadow={cardShadow}
              showHoverShadow={showHoverShadow}
              getCardBackground={getCardBackground}
              palette={palette}
              mobilePreview={mobilePreview}
            />
            </div>
          )}

          {visible.icons && (
            <div className={cn(dividerClass)}>
              <PreviewIconShowcase config={config} palette={palette} mobilePreview={mobilePreview} />
            </div>
          )}

          {visible.forms && (
            <div className={cn(dividerClass)}>
              <PreviewFormControls 
              config={config} 
              palette={palette}
              getButtonStyles={getButtonStyles}
              getCardBackground={getCardBackground}
              buttonClass={commonButtonClass}
              isDark={isDark}
              mobilePreview={mobilePreview}
              visible={{ textInputs: visible.textInputs, rangeSliders: visible.rangeSliders, checkboxes: visible.checkboxes }}
            />
            </div>
          )}

          {visible.faq && (
            <div className={cn(dividerClass)}>
              <PreviewFAQ config={config} palette={palette} cardShadow={cardShadow} showHoverShadow={showHoverShadow} getCardBackground={getCardBackground} />
            </div>
          )}

          {visible.imageGallery && (
            <div className={cn(dividerClass)}>
              <PreviewImageGallery config={config} palette={palette} cardShadow={cardShadow} showHoverShadow={showHoverShadow} getCardBackground={getCardBackground} mobilePreview={mobilePreview} />
            </div>
          )}

          {visible.searchBar && (
            <div className={cn(dividerClass)}>
              <PreviewSearchBar config={config} palette={palette} getCardBackground={getCardBackground} />
            </div>
          )}

          <div className={cn(dividerClass)}>
            <PreviewDivider palette={palette} />
          </div>

          {visible.contentWithImage && (
            <div className={cn(dividerClass)}>
              <PreviewContentWithImage config={config} palette={palette} getCardBackground={getCardBackground} cardShadow={cardShadow} showHoverShadow={showHoverShadow} mobilePreview={mobilePreview} />
            </div>
          )}

          {visible.dateTimePickers && (
            <div className={cn(dividerClass)}>
              <PreviewDateTimePickers config={config} palette={palette} getCardBackground={getCardBackground} mobilePreview={mobilePreview} />
            </div>
          )}

          {visible.stats && (
            <div className={cn(dividerClass)}>
              <PreviewStats config={config} cardShadow={cardShadow} showHoverShadow={showHoverShadow} getCardBackground={getCardBackground} palette={palette} mobilePreview={mobilePreview} />
            </div>
          )}

          {visible.footer && (
            <div className={cn(dividerClass)}>
              <PreviewFooter palette={palette} extras={config.extras} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// Helper component to render animated buttons based on hover type
function AnimatedButton({
  children,
  hoverType,
  buttonClass,
  buttonStyle,
  isPrimary = true,
}: {
  children: React.ReactNode
  hoverType: string
  buttonClass: string
  buttonStyle: React.CSSProperties
  isPrimary?: boolean
}) {
  const baseButtonClass = cn(buttonClass, hoverBehaviors[hoverType as keyof typeof hoverBehaviors])

  // Style 1: Glow with primary color
  if (hoverType === 'glow') {
    return (
      <div className="relative inline-block group">
        <button
          type="button"
          className={baseButtonClass}
          style={buttonStyle}
        >
          <span className="relative z-10">{children}</span>
        </button>
        <div 
          className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md -z-10"
          style={{ 
            backgroundColor: buttonStyle.backgroundColor || buttonStyle.borderColor,
            borderRadius: buttonStyle.borderRadius,
            filter: 'blur(8px)',
          }}
        />
      </div>
    )
  }

  // Style 2: Slide arrow (faster animation)
  if (hoverType === 'slide-arrow') {
    return (
      <button
        type="button"
        className={baseButtonClass}
        style={buttonStyle}
      >
        <span className="flex items-center gap-2">
          <span className="transition-all duration-200 group-hover:translate-x-1">{children}</span>
          <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </button>
    )
  }

  // Style 3 & 4: Circle fill effect (just enlarges)
  if (hoverType === 'circle-fill') {
    return (
      <button
        type="button"
        className={baseButtonClass}
        style={buttonStyle}
      >
        <span
          className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-150 transition-transform duration-700 origin-center pointer-events-none"
          style={{ 
            borderRadius: 'inherit',
          }}
        />
        <span className="relative z-10">
          {children}
        </span>
      </button>
    )
  }

  // Style 5: Rotate icon (circular background with icon rotating 45deg up)
  if (hoverType === 'rotate-icon') {
    return (
      <button
        type="button"
        className={baseButtonClass}
        style={buttonStyle}
      >
        <span className="flex items-center gap-2">
          {children}
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 transition-transform duration-300 group-hover:-rotate-45">
            <ChevronRight className="w-3 h-3" />
          </span>
        </span>
      </button>
    )
  }

  // Default: Simple scale or existing behaviors
  return (
    <button
      type="button"
      className={baseButtonClass}
      style={buttonStyle}
    >
      {children}
    </button>
  )
}

function PreviewNavbar({
  config,
  buttonClass,
  buttonShapeClass,
  getButtonStyles,
  getCardBackground,
  palette,
  mobilePreview,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  buttonClass: string
  buttonShapeClass: string
  getButtonStyles: (isPrimary?: boolean) => React.CSSProperties
  getCardBackground: (baseColor: string) => React.CSSProperties
  palette: PreviewPalette
  mobilePreview?: boolean
}) {
  const { extras, typography, buttons, colors } = config
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <style>{`
        .burger-menu {
          position: relative;
          width: 40px;
          height: 30px;
          background: transparent;
          cursor: pointer;
          display: block;
        }
        .burger-menu input {
          display: none;
        }
        .burger-menu span {
          display: block;
          position: absolute;
          height: 4px;
          width: 100%;
          border-radius: 9px;
          opacity: 1;
          left: 0;
          transform: rotate(0deg);
          transition: .25s ease-in-out;
        }
        .burger-menu span:nth-of-type(1) {
          top: 0px;
          transform-origin: left center;
        }
        .burger-menu span:nth-of-type(2) {
          top: 50%;
          transform: translateY(-50%);
          transform-origin: left center;
        }
        .burger-menu span:nth-of-type(3) {
          top: 100%;
          transform-origin: left center;
          transform: translateY(-100%);
        }
        .burger-menu input:checked ~ span:nth-of-type(1) {
          transform: rotate(45deg);
          top: 0px;
          left: 5px;
        }
        .burger-menu input:checked ~ span:nth-of-type(2) {
          width: 0%;
          opacity: 0;
        }
        .burger-menu input:checked ~ span:nth-of-type(3) {
          transform: rotate(-45deg);
          top: 28px;
          left: 5px;
        }
      `}</style>
      <div className="relative">
        <nav
          className={`flex gap-4 rounded-xl border px-5 py-4 text-sm shadow-sm transition duration-200 hover:shadow-lg ${mobilePreview ? 'flex-row items-center justify-between' : 'flex-col md:flex-row md:items-center md:justify-between'}`}
          style={{ ...getCardBackground(palette.card), borderColor: palette.border, color: palette.text }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: colors.accent }}>
              <Sparkles className="h-5 w-5" color={colors.background} />
            </div>
            <div>
              <p className="text-lg font-semibold" style={{ fontFamily: config.typography.headingFont }}>
                {extras.projectName}
              </p>
            </div>
          </div>
          {mobilePreview && (
            <label className="burger-menu">
              <input type="checkbox" checked={menuOpen} onChange={(e) => setMenuOpen(e.target.checked)} />
              <span style={{ backgroundColor: palette.text }}></span>
              <span style={{ backgroundColor: palette.text }}></span>
              <span style={{ backgroundColor: palette.text }}></span>
            </label>
          )}
          <div className={`${mobilePreview ? 'hidden' : 'flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wide'}`} style={{ color: palette.muted }}>
            <span>Overview</span>
            <span>Features</span>
            <span>Pricing</span>
          </div>
          {!mobilePreview && (
            <AnimatedButton
              hoverType={buttons.hover}
              buttonClass={cn(buttonClass, buttonShapeClass)}
              buttonStyle={getButtonStyles(true)}
            >
              Get started
            </AnimatedButton>
          )}
        </nav>
        
        {/* Mobile fade-in menu - only render when open */}
        {mobilePreview && menuOpen && (
          <>
            {/* Menu - Positioned directly below navbar */}
            <div
              className="absolute left-0 right-0 z-50 flex justify-center pt-4"
              style={{ 
                top: '100%',
                animation: 'fadeIn 0.3s ease-out'
              }}
              onClick={() => setMenuOpen(false)}
            >
            <style>{`
              @keyframes fadeIn {
                from {
                  opacity: 0;
                }
                to {
                  opacity: 1;
                }
              }
            `}</style>
            <div 
              className="flex flex-col items-center justify-center gap-8 w-full max-w-sm p-8"
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: palette.card,
                borderRadius: config.radiuses.cards,
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
              }}
            >
              <div className="flex flex-col items-center gap-6 text-base font-medium uppercase tracking-wide" style={{ color: palette.text }}>
                <span className="cursor-pointer hover:opacity-70 transition">Overview</span>
                <span className="cursor-pointer hover:opacity-70 transition">Features</span>
                <span className="cursor-pointer hover:opacity-70 transition">Pricing</span>
              </div>
              <AnimatedButton
                hoverType={buttons.hover}
                buttonClass={cn(buttonClass, buttonShapeClass, 'w-full')}
                buttonStyle={getButtonStyles(true)}
              >
                Get started
              </AnimatedButton>
            </div>
          </div>
        </>
        )}
      </div>
    </>
  )
}

function PreviewHero({
  config,
  alignClass,
  buttonClass,
  buttonShapeClass,
  getButtonStyles,
  getCardBackground,
  palette,
  mobilePreview,
  visible,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  alignClass: string
  buttonClass: string
  buttonShapeClass: string
  getButtonStyles: (isPrimary?: boolean) => React.CSSProperties
  getCardBackground: (baseColor: string) => React.CSSProperties
  palette: PreviewPalette
  mobilePreview?: boolean
  visible: { typography: boolean; buttons: boolean }
}) {
  const { typography, colors, buttons, icons } = config

  return (
    <div
      className={cn('flex flex-col gap-6 rounded-xl p-6 sm:p-8', alignClass)}
      style={{ borderRadius: Math.max(12, typography.baseFontSize), ...getCardBackground(palette.surface), color: palette.text }}
    >
      <div
        className="inline-flex items-center gap-2 rounded-full border border-dashed px-4 py-1 text-xs uppercase tracking-[0.3em]"
        style={{ borderColor: palette.border, color: palette.muted }}
      >
        <Shield className="h-4 w-4" /> Vibe: {config.extras.vibe}
      </div>
      
      {visible.typography && (
        <>
          <h1
            className="font-semibold"
            style={{ 
              fontFamily: typography.headingFont, 
              fontSize: mobilePreview ? `${Math.max(parseInt(typography.headingScale.h1) * 0.6, 28)}px` : typography.headingScale.h1, 
              lineHeight: typography.headingLineHeight 
            }}
          >
            Craft consistent, AI-ready style kits in minutes.
          </h1>
          <p className="text-base" style={{ fontFamily: typography.bodyFont, fontSize: `${typography.baseFontSize}px`, fontWeight: typography.bodyWeight, lineHeight: typography.bodyLineHeight, color: palette.muted }}>
            Define palettes, typography, layout, and interactions. Export a ready-to-use style prompt to keep every
            page cohesive.
          </p>
        </>
      )}
      
      {visible.buttons && (
        <>
          <div className={cn(
            'flex gap-3',
            mobilePreview ? 'flex-col items-start' : 'flex-wrap items-center'
          )}>
            <AnimatedButton
              hoverType={buttons.hover}
              buttonClass={cn(buttonClass, buttonShapeClass)}
              buttonStyle={getButtonStyles(true)}
              isPrimary={true}
            >
              Launch brief
            </AnimatedButton>
            <AnimatedButton
              hoverType={buttons.hover}
              buttonClass={cn(buttonClass, buttonShapeClass)}
              buttonStyle={getButtonStyles(false)}
              isPrimary={false}
            >
              Secondary action
            </AnimatedButton>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm" style={{ fontFamily: typography.bodyFont, fontWeight: typography.bodyWeight, color: palette.muted }}>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> {icons.library} icons
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> {buttons.style} buttons
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function PreviewFeaturesGrid({
  config,
  cardShadow,
  showHoverShadow,
  getCardBackground,
  palette,
  mobilePreview,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  cardShadow: string
  showHoverShadow: boolean
  getCardBackground: (baseColor: string) => React.CSSProperties
  palette: PreviewPalette
  mobilePreview: boolean
}) {
  const { colors, radiuses, typography } = config

  const featureCards = [
    {
      title: 'Color intelligence',
      copy: 'Primary/secondary mapping with neutral scale suggestions.',
      icon: <Sparkles className="h-5 w-5" />,
    },
    {
      title: 'Typography rhythm',
      copy: 'Heading/body font pairs plus H1–H3 sizing.',
      icon: <Zap className="h-5 w-5" />,
    },
    {
      title: 'Interaction rules',
      copy: 'Buttons, radiuses, and shadows captured for all states.',
      icon: <Shield className="h-5 w-5" />,
    },
  ]

  return (
    <div>
      <h2 className="text-lg font-semibold" style={{ fontFamily: config.typography.headingFont }}>
        Preview components
      </h2>
      <div className={`mt-4 grid grid-cols-1 gap-4 ${mobilePreview ? '' : 'md:grid-cols-3'}`}>
        {featureCards.map((card) => (
          <div
            key={card.title}
            className={cn(
              'group rounded-2xl border p-5 text-left transition-all duration-200',
              showHoverShadow && 'hover:-translate-y-1',
            )}
            style={{
              borderRadius: radiuses.cards,
              boxShadow: showHoverShadow ? 'none' : cardShadow,
              borderColor: palette.border,
              ...getCardBackground(palette.card),
              color: palette.text,
              ...(showHoverShadow && {
                '--tw-shadow': '0 18px 40px rgba(15, 23, 42, 0.12)',
                '--tw-shadow-colored': '0 18px 40px var(--tw-shadow-color)',
              } as any),
            }}
            onMouseEnter={(e) => {
              if (showHoverShadow) {
                e.currentTarget.style.boxShadow = shadowTokens.soft
              }
            }}
            onMouseLeave={(e) => {
              if (showHoverShadow) {
                e.currentTarget.style.boxShadow = 'none'
              }
            }}
          >
            <div
              className="mb-3 flex h-10 w-10 items-center justify-center rounded-full"
              style={{ backgroundColor: card.title === 'Typography rhythm' ? colors.secondary : palette.surface }}
            >
              {card.icon}
            </div>
            <p className="text-base font-semibold" style={{ fontFamily: config.typography.headingFont }}>
              {card.title}
            </p>
            <p className="text-sm" style={{ fontFamily: typography.bodyFont, fontSize: `${typography.baseFontSize}px`, fontWeight: typography.bodyWeight, color: palette.muted }}>
              {card.copy}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function PreviewIconShowcase({
  config,
  palette,
  mobilePreview,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  palette: PreviewPalette
  mobilePreview?: boolean
}) {
  const { icons } = config
  
  // Import all the icons we want to showcase
  const allShowcaseIcons = [
    { Icon: Sparkles, name: 'Sparkles' },
    { Icon: Shield, name: 'Shield' },
    { Icon: Target, name: 'Target' },
    { Icon: Users, name: 'Users' },
    { Icon: Zap, name: 'Zap' },
    { Icon: Heart, name: 'Heart' },
    { Icon: Star, name: 'Star' },
    { Icon: CheckCircle2, name: 'Check' },
    { Icon: AlertCircle, name: 'Alert' },
    { Icon: Settings, name: 'Settings' },
    { Icon: Mail, name: 'Mail' },
    { Icon: Bell, name: 'Bell' },
    { Icon: Calendar, name: 'Calendar' },
    { Icon: Clock, name: 'Clock' },
    { Icon: Download, name: 'Download' },
    { Icon: Upload, name: 'Upload' },
    { Icon: Search, name: 'Search' },
    { Icon: Filter, name: 'Filter' },
    { Icon: Home, name: 'Home' },
    { Icon: Folder, name: 'Folder' },
  ]
  
  // Show all 20 icons on both mobile and desktop
  const showcaseIcons = allShowcaseIcons

  const iconStyleClass = icons.style === 'outline' 
    ? 'fill-none stroke-2' 
    : icons.style === 'filled' 
    ? 'fill-current' 
    : 'fill-none stroke-1'

  return (
    <div>
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold" style={{ fontFamily: config.typography.headingFont }}>
            Icon showcase
          </h2>
          <div className="rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: palette.border, color: palette.text }}>
            Lucide · {icons.style}
          </div>
        </div>
        <p className="mt-2 text-xs" style={{ color: palette.muted }}>
          {icons.style === 'outline' ? 'Outlined strokes (stroke-2)' : icons.style === 'filled' ? 'Solid filled icons' : 'Minimal thin strokes (stroke-1)'}
        </p>
      </div>
      <div className="grid grid-cols-5 gap-3">
        {showcaseIcons.map(({ Icon, name }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 border p-3 transition hover:bg-muted/30"
            style={{ 
              borderRadius: config.radiuses.cards,
              borderColor: palette.border, 
              backgroundColor: palette.card 
            }}
          >
            <Icon 
              className={`h-6 w-6 ${iconStyleClass}`}
              style={{ color: palette.text }}
            />
            <span className="text-[10px] text-center" style={{ color: palette.muted }}>
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PreviewStats({
  config,
  cardShadow,
  showHoverShadow,
  getCardBackground,
  palette,
  mobilePreview,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  cardShadow: string
  showHoverShadow: boolean
  getCardBackground: (baseColor: string) => React.CSSProperties
  palette: PreviewPalette
  mobilePreview?: boolean
}) {
  const { typography } = config
  const stats = [
    { label: 'Projects launched', value: '120+', helper: 'Teams using this kit format' },
    { label: 'Time saved', value: '18 hrs', helper: 'Per project briefing' },
    { label: 'Consistency score', value: '98%', helper: 'Across generated pages' },
  ]

  return (
    <div
      className={cn(
        'rounded-2xl border p-6 transition-all duration-200',
        showHoverShadow && 'hover:-translate-y-1',
      )}
      style={{ 
        borderRadius: config.radiuses.cards,
        boxShadow: showHoverShadow ? 'none' : cardShadow, 
        borderColor: palette.border, 
        ...getCardBackground(palette.card), 
        color: palette.text 
      }}
      onMouseEnter={(e) => {
        if (showHoverShadow) {
          e.currentTarget.style.boxShadow = shadowTokens.soft
        }
      }}
      onMouseLeave={(e) => {
        if (showHoverShadow) {
          e.currentTarget.style.boxShadow = 'none'
        }
      }}
    >
      <h3 className="text-base font-semibold" style={{ fontFamily: config.typography.headingFont }}>
        Style impact
      </h3>
      <div className={`mt-4 grid grid-cols-1 gap-4 ${mobilePreview ? '' : 'sm:grid-cols-3'}`}>
        {stats.map((stat, index) => (
          <div key={stat.label} className="space-y-1">
            <p
              className="text-3xl font-bold"
              style={{ color: index === 1 ? config.colors.secondary : config.colors.primary }}
            >
              {stat.value}
            </p>
            <p className="text-sm font-medium">{stat.label}</p>
            <p className="text-xs" style={{ fontSize: `${typography.smallTextSize}px`, color: palette.muted }}>
              {stat.helper}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function PreviewFormControls({
  config,
  palette,
  getButtonStyles,
  getCardBackground,
  buttonClass,
  isDark,
  mobilePreview,
  visible,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  palette: PreviewPalette
  getButtonStyles: (isPrimary?: boolean) => React.CSSProperties
  getCardBackground: (baseColor: string) => React.CSSProperties
  buttonClass: string
  isDark: boolean
  mobilePreview: boolean
  visible: { textInputs: boolean; rangeSliders: boolean; checkboxes: boolean }
}) {
  const { colors, typography, radiuses } = config
  const [volumeValue, setVolumeValue] = useState(70)
  const [brightnessValue, setBrightnessValue] = useState(50)
  
  // Range input styling for light/dark mode
  const getRangeInputStyle = (accentColor: string, value: number): React.CSSProperties => {
    const percentage = value
    const trackColor = isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(229, 231, 235, 1)'
    
    return {
      // @ts-ignore
      '--range-color': accentColor,
      background: `linear-gradient(to right, ${accentColor} 0%, ${accentColor} ${percentage}%, ${trackColor} ${percentage}%, ${trackColor} 100%)`,
    }
  }

  return (
    <div>
      <style>{`
        .range-input {
          -webkit-appearance: none;
          appearance: none;
          cursor: pointer;
          width: 100%;
          height: 6px;
          border-radius: 3px;
          outline: none;
        }
        
        .range-input::-webkit-slider-runnable-track {
          width: 100%;
          height: 6px;
          background: transparent;
          border-radius: 3px;
        }
        
        .range-input::-moz-range-track {
          width: 100%;
          height: 6px;
          background: ${isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(229, 231, 235, 1)'};
          border-radius: 3px;
        }
        
        .range-input::-moz-range-progress {
          background: var(--range-color);
          height: 6px;
          border-radius: 3px;
        }
        
        .range-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--range-color);
          cursor: pointer;
          margin-top: -5px;
        }
        
        .range-input::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--range-color);
          cursor: pointer;
          border: none;
        }
      `}</style>
      <h2
        className="mb-6 text-2xl font-bold"
        style={{ fontFamily: typography.headingFont, fontSize: `${typography.headingScale.h3}px` }}
      >
        Form Controls
      </h2>
      <div className={`grid gap-6 ${mobilePreview ? '' : 'md:grid-cols-2'}`}>
        {visible.checkboxes && (
          <>
            {/* Checkboxes */}
            <div
              className="rounded-xl border p-6"
              style={{ borderColor: palette.border, ...getCardBackground(palette.card), borderRadius: radiuses.cards }}
            >
              <h3 className="mb-4 text-base font-semibold" style={{ fontFamily: typography.headingFont }}>
                Checkboxes
              </h3>
              <div className="space-y-3">
                {['Enable notifications', 'Subscribe to newsletter', 'Accept terms and conditions'].map((label) => (
                  <label key={label} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="h-5 w-5 cursor-pointer"
                      style={{ accentColor: colors.primary, borderRadius: '4px' }}
                      defaultChecked={label === 'Enable notifications'}
                    />
                    <span className="text-sm" style={{ color: palette.text }}>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Radio Buttons */}
            <div
              className="rounded-xl border p-6"
              style={{ borderColor: palette.border, ...getCardBackground(palette.card), borderRadius: radiuses.cards }}
            >
              <h3 className="mb-4 text-base font-semibold" style={{ fontFamily: typography.headingFont }}>
                Radio Buttons
              </h3>
              <div className="space-y-3">
                {['Monthly billing', 'Yearly billing', 'Custom plan'].map((label, idx) => (
                  <label key={label} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="billing"
                      className="h-5 w-5 cursor-pointer"
                      style={{ accentColor: colors.primary }}
                      defaultChecked={idx === 0}
                    />
                    <span className="text-sm" style={{ color: palette.text }}>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        {visible.rangeSliders && (
          <>
            {/* Slider */}
            <div
              className="rounded-xl border p-6"
              style={{ borderColor: palette.border, ...getCardBackground(palette.card), borderRadius: radiuses.cards }}
            >
              <h3 className="mb-4 text-base font-semibold" style={{ fontFamily: typography.headingFont }}>
                Range Slider
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm" style={{ color: palette.muted }}>Volume</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volumeValue}
                    onChange={(e) => setVolumeValue(Number(e.target.value))}
                    className="w-full cursor-pointer range-input"
                    style={getRangeInputStyle(colors.primary, volumeValue)}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm" style={{ color: palette.muted }}>Brightness</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={brightnessValue}
                    onChange={(e) => setBrightnessValue(Number(e.target.value))}
                    className="w-full cursor-pointer range-input"
                    style={getRangeInputStyle(colors.secondary, brightnessValue)}
                  />
                </div>
              </div>
            </div>

          </>
        )}

        {visible.textInputs && (
          <>
            {/* Text Input */}
            <div
              className="rounded-xl border p-6"
              style={{ borderColor: palette.border, ...getCardBackground(palette.card), borderRadius: radiuses.cards }}
            >
              <h3 className="mb-4 text-base font-semibold" style={{ fontFamily: typography.headingFont }}>
                Text Input
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium" style={{ color: palette.text }}>Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border px-4 py-2 text-sm focus:outline-none focus:ring-2"
                    style={{
                      borderColor: palette.border,
                      backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
                      color: palette.text,
                      borderRadius: radiuses.buttons,
                    }}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium" style={{ color: palette.text }}>Message</label>
                  <textarea
                    placeholder="Your message..."
                    rows={3}
                    className="w-full rounded-lg border px-4 py-2 text-sm focus:outline-none focus:ring-2"
                    style={{
                      borderColor: palette.border,
                      backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
                      color: palette.text,
                      borderRadius: String(radiuses.inputs) === '999px' ? '12px' : radiuses.inputs,
                    }}
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function PreviewFAQ({
  config,
  palette,
  cardShadow,
  showHoverShadow,
  getCardBackground,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  palette: PreviewPalette
  cardShadow: string
  showHoverShadow: boolean
  getCardBackground: (baseColor: string) => React.CSSProperties
}) {
  const { typography, radiuses, colors } = config

  const faqs = [
    {
      question: 'How do I customize my theme?',
      answer: 'Use the control panel on the left to adjust colors, typography, layout, and more. Changes are reflected in real-time.',
    },
    {
      question: 'Can I export my design system?',
      answer: 'Yes! Click the Export button to download your complete style kit as CSS variables, Tailwind config, or JSON.',
    },
    {
      question: 'Is this compatible with my framework?',
      answer: 'Absolutely. The generated styles work with React, Vue, Angular, or any modern web framework.',
    },
  ]

  return (
    <div>
      <h2
        className="mb-6 text-2xl font-bold"
        style={{ fontFamily: typography.headingFont, fontSize: `${typography.headingScale.h3}px` }}
      >
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className={cn(
              'rounded-xl border p-6 transition-all duration-200',
              showHoverShadow && 'hover:-translate-y-1'
            )}
            style={{
              borderColor: palette.border,
              ...getCardBackground(palette.card),
              boxShadow: showHoverShadow ? 'none' : cardShadow,
              borderRadius: radiuses.cards,
            }}
            onMouseEnter={(e) => {
              if (showHoverShadow) {
                e.currentTarget.style.boxShadow = shadowTokens.soft
              }
            }}
            onMouseLeave={(e) => {
              if (showHoverShadow) {
                e.currentTarget.style.boxShadow = 'none'
              }
            }}
          >
            <h3 className="mb-2 text-base font-semibold" style={{ fontFamily: typography.headingFont, color: colors.primary }}>
              {faq.question}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: palette.muted }}>
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function PreviewImageGallery({
  config,
  palette,
  cardShadow,
  showHoverShadow,
  getCardBackground,
  mobilePreview,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  palette: PreviewPalette
  cardShadow: string
  showHoverShadow: boolean
  getCardBackground: (baseColor: string) => React.CSSProperties
  mobilePreview: boolean
}) {
  const { typography, radiuses } = config

  const images = [
    { src: img1, title: 'Mountain Vista', description: 'Breathtaking alpine scenery' },
    { src: img2, title: 'Ocean Waves', description: 'Peaceful coastal views' },
    { src: img3, title: 'City Lights', description: 'Urban nighttime energy' },
    { src: img4, title: 'Desert Sunset', description: 'Golden hour in the dunes' },
    { src: img5, title: 'Forest Path', description: 'Serene woodland trail' },
    { src: img6, title: 'Northern Lights', description: 'Aurora borealis display' },
  ]

  return (
    <div>
      <h2
        className="mb-6 text-2xl font-bold"
        style={{ fontFamily: typography.headingFont, fontSize: `${typography.headingScale.h3}px` }}
      >
        Image Gallery
      </h2>
      <div className={`grid gap-6 ${mobilePreview ? '' : 'md:grid-cols-3'}`}>
        {images.map((image, idx) => (
          <div
            key={idx}
            className={cn(
              'overflow-hidden rounded-xl border transition-all duration-200',
              showHoverShadow ? 'hover:-translate-y-1' : 'hover:scale-105'
            )}
            style={{
              borderColor: palette.border,
              ...getCardBackground(palette.card),
              boxShadow: showHoverShadow ? 'none' : cardShadow,
              borderRadius: radiuses.cards,
            }}
            onMouseEnter={(e) => {
              if (showHoverShadow) {
                e.currentTarget.style.boxShadow = shadowTokens.soft
              }
            }}
            onMouseLeave={(e) => {
              if (showHoverShadow) {
                e.currentTarget.style.boxShadow = 'none'
              }
            }}
          >
            <img
              src={image.src}
              alt={image.title}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="mb-1 text-base font-semibold" style={{ fontFamily: typography.headingFont }}>
                {image.title}
              </h3>
              <p className="text-sm" style={{ color: palette.muted }}>
                {image.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PreviewSearchBar({
  config,
  palette,
  getCardBackground,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  palette: PreviewPalette
  getCardBackground: (baseColor: string) => React.CSSProperties
}) {
  const { typography, radiuses, colors } = config

  return (
    <div>
      <h2
        className="mb-6 text-2xl font-bold"
        style={{ fontFamily: typography.headingFont, fontSize: `${typography.headingScale.h3}px` }}
      >
        Search
      </h2>
      <div
        className="flex items-center gap-3 rounded-xl border px-4 py-3"
        style={{
          borderColor: palette.border,
          ...getCardBackground(palette.card),
          borderRadius: radiuses.inputs,
        }}
      >
        <Search className="h-5 w-5" style={{ color: palette.muted }} />
        <input
          type="text"
          placeholder="Search for anything..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          style={{ color: palette.text, fontFamily: typography.bodyFont }}
        />
      </div>
    </div>
  )
}

function PreviewDivider({
  palette,
}: {
  palette: PreviewPalette
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-xs uppercase tracking-wide" style={{ color: palette.muted }}>
          Horizontal Divider
        </p>
        <div className="h-px w-full" style={{ backgroundColor: palette.border }} />
      </div>
      
      <div>
        <p className="mb-3 text-xs uppercase tracking-wide" style={{ color: palette.muted }}>
          Divider with Text
        </p>
        <div className="flex items-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: palette.border }} />
          <span className="text-sm" style={{ color: palette.muted }}>OR</span>
          <div className="h-px flex-1" style={{ backgroundColor: palette.border }} />
        </div>
      </div>
      
      <div>
        <p className="mb-3 text-xs uppercase tracking-wide" style={{ color: palette.muted }}>
          Dashed Divider
        </p>
        <div className="h-px w-full border-t border-dashed" style={{ borderColor: palette.border }} />
      </div>
    </div>
  )
}

function PreviewContentWithImage({
  config,
  palette,
  getCardBackground,
  cardShadow,
  showHoverShadow,
  mobilePreview,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  palette: PreviewPalette
  getCardBackground: (baseColor: string) => React.CSSProperties
  cardShadow: string
  showHoverShadow: boolean
  mobilePreview: boolean
}) {
  const { typography, radiuses, colors } = config

  return (
    <div
      className={cn(
        `grid gap-6 rounded-xl border p-6 transition-all duration-200 ${mobilePreview ? '' : 'md:grid-cols-2 md:items-center'}`,
        showHoverShadow && 'hover:-translate-y-1'
      )}
      style={{
        borderColor: palette.border,
        ...getCardBackground(palette.card),
        boxShadow: showHoverShadow ? 'none' : cardShadow,
        borderRadius: radiuses.cards,
      }}
      onMouseEnter={(e) => {
        if (showHoverShadow) {
          e.currentTarget.style.boxShadow = shadowTokens.soft
        }
      }}
      onMouseLeave={(e) => {
        if (showHoverShadow) {
          e.currentTarget.style.boxShadow = 'none'
        }
      }}
    >
      {/* Text Content */}
      <div className="space-y-4">
        <h2
          className="text-2xl font-bold"
          style={{ fontFamily: typography.headingFont, fontSize: `${typography.headingScale.h2}px` }}
        >
          Beautiful design meets powerful functionality
        </h2>
        <p className="text-base leading-relaxed" style={{ color: palette.muted, fontFamily: typography.bodyFont }}>
          Create stunning interfaces with our comprehensive design system. Every component is crafted with attention
          to detail and accessibility in mind.
        </p>
        <ul className="space-y-2">
          {['Fully customizable', 'Responsive by default', 'Accessible components'].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" style={{ color: colors.primary }} />
              <span className="text-sm" style={{ color: palette.text }}>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Image */}
      <img
        src={img7}
        alt="Design showcase"
        className="h-64 w-full rounded-lg object-cover"
        style={{
          borderRadius: radiuses.cards,
        }}
      />
    </div>
  )
}

function PreviewDateTimePickers({
  config,
  palette,
  getCardBackground,
  mobilePreview,
}: {
  config: ReturnType<typeof useThemeConfig>['config']
  palette: PreviewPalette
  getCardBackground: (baseColor: string, includePattern?: boolean) => React.CSSProperties
  mobilePreview: boolean
}) {
  const { typography, radiuses, colors } = config
  const [selectedDate, setSelectedDate] = useState(18)
  const [selectedMonth, setSelectedMonth] = useState(10) // November (0-indexed)
  const [selectedYear, setSelectedYear] = useState(2025)
  const [dateInputValue, setDateInputValue] = useState('')
  const [selectedHour, setSelectedHour] = useState(2)
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>('PM')

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const formatDate = (day: number, month: number, year: number) => {
    return `${monthsShort[month]} ${day}, ${year}`
  }

  const formatTime = (hour: number, period: 'AM' | 'PM') => {
    return `${hour}:44 ${period}`
  }

  const parseDateInput = (input: string) => {
    // Try to parse various date formats: "Nov 18, 2025", "11/18/2025", "2025-11-18", etc.
    const date = new Date(input)
    if (!isNaN(date.getTime())) {
      setSelectedMonth(date.getMonth())
      setSelectedDate(date.getDate())
      setSelectedYear(date.getFullYear())
    }
  }

  const handleDateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateInputValue(e.target.value)
  }

  const handleDateInputBlur = () => {
    if (dateInputValue) {
      parseDateInput(dateInputValue)
    }
    setDateInputValue('') // Reset to show formatted date
  }

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11)
      setSelectedYear(selectedYear - 1)
    } else {
      setSelectedMonth(selectedMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0)
      setSelectedYear(selectedYear + 1)
    } else {
      setSelectedMonth(selectedMonth + 1)
    }
  }

  const daysInMonth = getDaysInMonth(selectedMonth, selectedYear)

  return (
    <div>
      <h2
        className="mb-6 text-2xl font-bold"
        style={{ fontFamily: typography.headingFont, fontSize: `${typography.headingScale.h3}px` }}
      >
        Date & Time Pickers
      </h2>
      <div className={`grid gap-6 ${mobilePreview ? '' : 'md:grid-cols-2'}`}>
        {/* Date Picker */}
        <div
          className="rounded-xl border p-6"
          style={{
            borderColor: palette.border,
            ...getCardBackground(palette.card, false),
            borderRadius: radiuses.cards,
          }}
        >
          <h3 className="mb-4 text-base font-semibold" style={{ fontFamily: typography.headingFont }}>
            Date Picker
          </h3>
          
          {/* Date Input */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium" style={{ color: palette.text }}>
              Select Date
            </label>
            <div
              className="flex items-center gap-2 rounded-lg border px-4 py-2"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.surface,
                borderRadius: radiuses.inputs,
              }}
            >
              <Calendar className="h-5 w-5" style={{ color: colors.primary }} />
              <input
                type="text"
                value={dateInputValue || formatDate(selectedDate, selectedMonth, selectedYear)}
                onChange={handleDateInputChange}
                onBlur={handleDateInputBlur}
                onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                placeholder="Nov 18, 2025"
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: palette.text, fontFamily: typography.bodyFont }}
              />
            </div>
          </div>

          {/* Mini Calendar */}
          <div
            className="rounded-lg border p-3"
            style={{
              borderColor: palette.border,
              backgroundColor: palette.surface,
              borderRadius: radiuses.inputs,
            }}
          >
            {/* Calendar Header */}
            <div className="mb-3 flex items-center justify-between">
              <button
                onClick={handlePrevMonth}
                className="p-1 hover:bg-opacity-10 hover:bg-white rounded transition"
                style={{ color: colors.primary }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button className="text-sm font-semibold" style={{ color: colors.primary }}>
                {months[selectedMonth]} {selectedYear}
              </button>
              <button
                onClick={handleNextMonth}
                className="p-1 hover:bg-opacity-10 hover:bg-white rounded transition"
                style={{ color: colors.primary }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            
            {/* Days of Week */}
            <div className="mb-2 grid grid-cols-7 gap-1 text-center">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={i} className="text-xs font-medium" style={{ color: palette.muted }}>
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1">
              {[...Array(35)].map((_, i) => {
                const day = i - 2
                const isSelected = day === selectedDate
                const isValid = day > 0 && day <= daysInMonth
                
                return (
                  <button
                    key={i}
                    disabled={!isValid}
                    onClick={() => isValid && setSelectedDate(day)}
                    className="aspect-square rounded-full text-xs font-medium transition hover:bg-opacity-20"
                    style={{
                      backgroundColor: isSelected ? colors.primary : 'transparent',
                      color: isSelected ? '#ffffff' : isValid ? palette.text : palette.muted,
                      opacity: isValid ? 1 : 0.3,
                      cursor: isValid ? 'pointer' : 'default',
                    }}
                  >
                    {isValid ? day : ''}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Time Picker */}
        <div
          className="rounded-xl border p-6"
          style={{
            borderColor: palette.border,
            ...getCardBackground(palette.card, false),
            borderRadius: radiuses.cards,
          }}
        >
          <h3 className="mb-4 text-base font-semibold" style={{ fontFamily: typography.headingFont }}>
            Time Picker
          </h3>
          
          {/* Time Input */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium" style={{ color: palette.text }}>
              Select Time
            </label>
            <div
              className="flex items-center gap-2 rounded-lg border px-4 py-2"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.surface,
                borderRadius: radiuses.inputs,
              }}
            >
              <Clock className="h-5 w-5" style={{ color: colors.primary }} />
              <input
                type="text"
                value={formatTime(selectedHour, selectedPeriod)}
                readOnly
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: palette.text, fontFamily: typography.bodyFont }}
              />
            </div>
          </div>

          {/* Clock Face */}
          <div className="flex flex-col items-center">
            <div
              className="relative flex h-48 w-48 items-center justify-center rounded-full border-2"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.surface,
              }}
            >
              {/* Clock Numbers */}
              {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((hour, i) => {
                const angle = (i * 30 - 90) * (Math.PI / 180)
                const radius = 70
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius
                const isSelected = hour === selectedHour
                
                return (
                  <button
                    key={hour}
                    onClick={() => setSelectedHour(hour)}
                    className="absolute text-sm font-medium cursor-pointer hover:scale-110 transition"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                      color: isSelected ? colors.primary : palette.text,
                      fontWeight: isSelected ? 'bold' : 'normal',
                    }}
                  >
                    {hour}
                  </button>
                )
              })}
              
              {/* Center Dot */}
              <div
                className="absolute h-3 w-3 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              
              {/* Clock Hand */}
              <div
                className="absolute h-0.5 origin-left transition-transform duration-300"
                style={{
                  width: '70px',
                  backgroundColor: colors.primary,
                  transform: `rotate(${(selectedHour % 12) * 30 - 90}deg)`,
                  left: '50%',
                  top: '50%',
                }}
              />
            </div>
            
            {/* AM/PM Toggle */}
            <div className="mt-4 flex gap-2">
              {['AM', 'PM'].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period as 'AM' | 'PM')}
                  className="rounded-lg px-6 py-2 text-sm font-semibold transition cursor-pointer hover:opacity-80"
                  style={{
                    backgroundColor: period === selectedPeriod ? colors.primary : palette.surface,
                    color: period === selectedPeriod ? '#ffffff' : palette.text,
                    border: `1px solid ${palette.border}`,
                    borderRadius: radiuses.buttons,
                  }}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PreviewFooter({ palette, extras }: { palette: PreviewPalette; extras: ReturnType<typeof useThemeConfig>['config']['extras'] }) {
  return (
    <footer
      className="rounded-xl border px-6 py-8"
      style={{ borderColor: palette.border, backgroundColor: palette.surface, color: palette.text }}
    >
      {/* Row 1: Company Info */}
      <div className="mb-6 space-y-2">
        <h3 className="text-sm font-semibold" style={{ color: palette.text }}>
          {extras.projectName}
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: palette.muted }}>
          Building beautiful, consistent experiences for the modern web.
        </p>
      </div>

      {/* Row 2: Links in 3 columns */}
      <div className="mb-6 grid grid-cols-3 gap-6">
        {/* Product Links */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: palette.text }}>
            Product
          </h4>
          <ul className="space-y-1.5 text-xs" style={{ color: palette.muted }}>
            <li>Features</li>
            <li>Pricing</li>
            <li>Documentation</li>
            <li>Changelog</li>
          </ul>
        </div>

        {/* Company Links */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: palette.text }}>
            Company
          </h4>
          <ul className="space-y-1.5 text-xs" style={{ color: palette.muted }}>
            <li>About</li>
            <li>Blog</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Legal Links */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: palette.text }}>
            Legal
          </h4>
          <ul className="space-y-1.5 text-xs" style={{ color: palette.muted }}>
            <li>Privacy</li>
            <li>Terms</li>
            <li>Security</li>
            <li>Cookies</li>
          </ul>
        </div>
      </div>

      {/* Row 3: Bottom Bar */}
      <div className="border-t pt-4 text-xs" style={{ borderColor: palette.border, color: palette.muted }}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs">© 2024 {extras.projectName}. All rights reserved.</p>
          <div className="flex gap-4 text-xs">
            <span>Twitter</span>
            <span>GitHub</span>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

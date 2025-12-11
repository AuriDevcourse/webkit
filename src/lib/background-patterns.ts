import type { ExtrasConfig } from '@/types/theme'

export function getBackgroundPattern(
  pattern: ExtrasConfig['backgroundPattern'],
  size: number = 100,
  opacity: number = 100,
  gradientColors?: string[]
): React.CSSProperties {
  const scale = size / 100
  const opacityValue = opacity / 100
  
  // Helper to convert hex to rgba
  const hexToRgba = (hex: string, alpha: number): string => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }
  
  switch (pattern) {
    case 'grid-light':
      return {
        backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(225, 225, 225, ${opacityValue}) 25%, rgba(225, 225, 225, ${opacityValue}) 26%, transparent 27%, transparent 74%, rgba(225, 225, 225, ${opacityValue}) 75%, rgba(225, 225, 225, ${opacityValue}) 76%, transparent 77%, transparent),
          linear-gradient(90deg, transparent 24%, rgba(225, 225, 225, ${opacityValue}) 25%, rgba(225, 225, 225, ${opacityValue}) 26%, transparent 27%, transparent 74%, rgba(225, 225, 225, ${opacityValue}) 75%, rgba(225, 225, 225, ${opacityValue}) 76%, transparent 77%, transparent)`,
        backgroundSize: `${55 * scale}px ${55 * scale}px`,
      }
    
    case 'dots-dark':
      return {
        backgroundImage: `radial-gradient(rgba(255, 255, 255, ${0.171 * opacityValue}) 2px, transparent 0)`,
        backgroundSize: `${30 * scale}px ${30 * scale}px`,
        backgroundPosition: '-5px -5px',
      }
    
    case 'grid-dark':
      return {
        backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(114, 114, 114, ${0.3 * opacityValue}) 25%, rgba(114, 114, 114, ${0.3 * opacityValue}) 26%, transparent 27%, transparent 74%, rgba(114, 114, 114, ${0.3 * opacityValue}) 75%, rgba(114, 114, 114, ${0.3 * opacityValue}) 76%, transparent 77%, transparent),
          linear-gradient(90deg, transparent 24%, rgba(114, 114, 114, ${0.3 * opacityValue}) 25%, rgba(114, 114, 114, ${0.3 * opacityValue}) 26%, transparent 27%, transparent 74%, rgba(114, 114, 114, ${0.3 * opacityValue}) 75%, rgba(114, 114, 114, ${0.3 * opacityValue}) 76%, transparent 77%, transparent)`,
        backgroundSize: `${55 * scale}px ${55 * scale}px`,
      }
    
    case 'circuit':
      return {
        backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent ${19 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${19 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${20 * scale}px,
            transparent ${20 * scale}px,
            transparent ${39 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${39 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${40 * scale}px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent ${19 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${19 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${20 * scale}px,
            transparent ${20 * scale}px,
            transparent ${39 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${39 * scale}px,
            rgba(75, 85, 99, ${0.08 * opacityValue}) ${40 * scale}px
          ),
          radial-gradient(
            circle at ${20 * scale}px ${20 * scale}px,
            rgba(55, 65, 81, ${0.12 * opacityValue}) 2px,
            transparent 2px
          ),
          radial-gradient(
            circle at ${40 * scale}px ${40 * scale}px,
            rgba(55, 65, 81, ${0.12 * opacityValue}) 2px,
            transparent 2px
          )`,
        backgroundSize: `${40 * scale}px ${40 * scale}px, ${40 * scale}px ${40 * scale}px, ${40 * scale}px ${40 * scale}px, ${40 * scale}px ${40 * scale}px`,
      }
    
    case 'gradient-dots':
      const colors = gradientColors && gradientColors.length > 0
        ? gradientColors.map(hex => hexToRgba(hex, opacityValue)).join(', ')
        : `rgba(255, 0, 0, ${opacityValue}), rgba(255, 165, 0, ${opacityValue}), rgba(255, 255, 0, ${opacityValue}), rgba(0, 255, 0, ${opacityValue}), rgba(0, 255, 255, ${opacityValue}), rgba(0, 0, 255, ${opacityValue}), rgba(75, 0, 130, ${opacityValue}), rgba(255, 20, 147, ${opacityValue})`
      
      return {
        backgroundImage: `radial-gradient(rgba(0, 0, 0, ${opacityValue}) 55%, transparent),
          linear-gradient(135deg, ${colors})`,
        backgroundSize: `100% ${0.5 * scale}%, contain`,
      }
    
    case 'none':
    default:
      return {}
  }
}

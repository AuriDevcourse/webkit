import { useThemeConfig } from '@/features/theme/theme-provider'
import type { ComponentVisibility } from '@/types/theme'
import { 
  PanelTop, 
  LayoutTemplate, 
  LayoutGrid, 
  Shapes, 
  FileText, 
  CircleHelp, 
  Image, 
  Search, 
  AlignLeft, 
  Calendar, 
  BarChart3, 
  PanelBottom 
} from 'lucide-react'

const componentOptions: Array<{
  key: keyof ComponentVisibility
  label: string
  description: string
  icon: React.ElementType
  children?: Array<keyof ComponentVisibility>
}> = [
  { key: 'navbar', label: 'Navigation Bar', description: 'Top navigation with logo and menu items', icon: PanelTop },
  { 
    key: 'hero', 
    label: 'Hero Section', 
    description: 'Main headline with CTA buttons',
    icon: LayoutTemplate,
    children: ['typography', 'buttons']
  },
  { key: 'cards', label: 'Cards', description: 'Feature cards with shadows and borders', icon: LayoutGrid },
  { key: 'icons', label: 'Icons', description: 'Icon library showcase and usage examples', icon: Shapes },
  { 
    key: 'forms', 
    label: 'Forms', 
    description: 'Complete form layouts with labels and validation',
    icon: FileText,
    children: ['textInputs', 'rangeSliders', 'checkboxes']
  },
  { key: 'faq', label: 'FAQ Accordions', description: 'Collapsible FAQ sections', icon: CircleHelp },
  { key: 'imageGallery', label: 'Image Gallery', description: 'Grid of images with hover effects', icon: Image },
  { key: 'searchBar', label: 'Search Bar', description: 'Search input with icon and filters', icon: Search },
  { key: 'contentWithImage', label: 'Content + Image', description: 'Text content alongside an image', icon: AlignLeft },
  { key: 'dateTimePickers', label: 'Date/Time Pickers', description: 'Calendar and clock picker components', icon: Calendar },
  { key: 'stats', label: 'Stats Section', description: 'Metrics and statistics display', icon: BarChart3 },
  { key: 'footer', label: 'Footer', description: 'Bottom footer with links and info', icon: PanelBottom },
]

export function ComponentsSection() {
  const { config, updateSection } = useThemeConfig()
  
  // Fallback for backward compatibility with old localStorage data
  const visibleComponents = config.extras.visibleComponents || {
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

  const toggleComponent = (key: keyof ComponentVisibility) => {
    updateSection('extras', (prev) => ({
      ...prev,
      visibleComponents: {
        ...(prev.visibleComponents || visibleComponents),
        [key]: !(prev.visibleComponents?.[key] ?? true),
      },
    }))
  }

  const toggleAll = (visible: boolean) => {
    updateSection('extras', (prev) => ({
      ...prev,
      visibleComponents: Object.keys(visibleComponents).reduce(
        (acc, key) => ({ ...acc, [key]: visible }),
        {} as ComponentVisibility,
      ),
    }))
  }

  const visibleCount = Object.values(visibleComponents).filter(Boolean).length
  const totalCount = componentOptions.length

  return (
    <div className="space-y-3 text-sm">
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-muted-foreground">
          {visibleCount} of {totalCount} visible
        </p>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => toggleAll(true)}
            className="rounded-md border border-border/60 bg-white px-2 py-1 text-[10px] font-medium hover:bg-muted/40 transition"
          >
            All
          </button>
          <button
            type="button"
            onClick={() => toggleAll(false)}
            className="rounded-md border border-border/60 bg-white px-2 py-1 text-[10px] font-medium hover:bg-muted/40 transition"
          >
            None
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {componentOptions.map((option) => {
          const isActive = visibleComponents[option.key]
          
          return (
            <button
              key={option.key}
              type="button"
              onClick={() => toggleComponent(option.key)}
              title={option.label}
              className={`group relative flex h-12 items-center justify-center rounded-md border transition ${
                isActive
                  ? 'border-primary bg-primary/5 hover:bg-primary/10'
                  : 'border-border/60 bg-white/80 hover:bg-muted/20'
              }`}
            >
              <option.icon className={`h-5 w-5 transition ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`} />
              {isActive && (
                <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white">
                  <span className="text-[10px] font-bold">✓</span>
                </div>
              )}
              <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                {option.label}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

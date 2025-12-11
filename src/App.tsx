import { useState } from 'react'
import { Moon, PanelLeftClose, PanelLeftOpen, Sun, Sparkles, Smartphone } from 'lucide-react'

import { SidebarPanel, SidebarSection } from '@/components/sidebar-panel'
import { useThemeConfig } from '@/features/theme/theme-provider'
import { ColorsSection } from '@/components/sections/colors-section'
import { CornersSection } from '@/components/sections/corners-section'
import { LayoutSection } from '@/components/sections/layout-section'
import { ShadowsSection } from '@/components/sections/shadows-section'
import { TypographySection } from '@/components/sections/typography-section'
import { ButtonsSection } from '@/components/sections/buttons-section'
import { IconsSection } from '@/components/sections/icons-section'
import { ExportSection } from '@/components/sections/export-section'
import { ComponentsSection } from '@/components/sections/components-section'
import { PreviewCanvas } from '@/components/preview/preview-canvas'
import { cn } from '@/lib/utils'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('light')
  const [showGradient, setShowGradient] = useState(false)
  const [mobilePreview, setMobilePreview] = useState(false)
  const { resetConfig } = useThemeConfig()

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-hidden">
      <header className="border-b border-border/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-end px-6 py-5 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPreviewMode((prev) => (prev === 'light' ? 'dark' : 'light'))}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground hover:bg-muted/40"
            >
              {previewMode === 'light' ? (
                <>
                  <Moon className="h-4 w-4" /> Dark preview
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4" /> Light preview
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowGradient((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                showGradient
                  ? 'border-primary bg-primary text-white'
                  : 'border-border/70 text-muted-foreground hover:bg-muted/40'
              }`}
            >
              <Sparkles className="h-4 w-4" /> Test gradient
            </button>
            <button
              type="button"
              onClick={() => setMobilePreview((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                mobilePreview
                  ? 'border-primary bg-primary text-white'
                  : 'border-border/70 text-muted-foreground hover:bg-muted/40'
              }`}
            >
              <Smartphone className="h-4 w-4" /> Mobile
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex w-full max-w-[1600px] flex-1 px-0 py-0">
        <div className={cn('flex-1 transition-all duration-300', sidebarOpen ? 'lg:ml-[560px]' : 'lg:ml-0')}>
          <PreviewCanvas mode={previewMode} showGradient={showGradient} mobilePreview={mobilePreview} />
        </div>

        <div
          className={cn(
            'fixed inset-y-0 left-0 z-40 w-full max-w-[520px] transform border-r border-border/60 bg-muted/70 backdrop-blur transition-transform duration-300 ease-out flex flex-col',
            'shadow-xl lg:max-w-[560px]',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="flex-1 overflow-y-auto">
            <SidebarPanel
              title="Controls"
              subtitle="Design Inputs"
              className="border-none bg-transparent px-4 py-6 sm:px-6"
              onReset={resetConfig}
            >
          <SidebarSection
            title="Preview"
            description="Toggle which components to show in the preview."
            status="done"
          >
            <ComponentsSection />
          </SidebarSection>
          <SidebarSection
            title="Colors"
            description="Primary, secondary, accent, background, surface, text."
            status="done"
          >
            <ColorsSection previewMode={previewMode} />
          </SidebarSection>
          <SidebarSection
            title="Typography"
            description="Heading/body fonts, base size, heading scale."
            status="done"
          >
            <TypographySection />
          </SidebarSection>
          <SidebarSection
            title="Layout"
            description="Page width and content alignment."
            status="done"
          >
            <LayoutSection />
          </SidebarSection>
          <SidebarSection
            title="Corners & Shadows"
            description="Radiuses and elevation rules for cards/buttons."
            status="done"
          >
            <CornersSection />
            <div className="mt-6 border-t border-dashed border-border/50 pt-6">
              <ShadowsSection />
            </div>
          </SidebarSection>
          <SidebarSection
            title="Buttons & Icons"
            description="Button style, hover states, iconography."
            status="done"
          >
            <ButtonsSection />
            <div className="mt-6 border-t border-dashed border-border/50 pt-6">
              <IconsSection />
            </div>
          </SidebarSection>
          <SidebarSection
            title="Export"
            description="Export your design system configuration."
            status="done"
          >
            <ExportSection />
          </SidebarSection>
          </SidebarPanel>
          </div>
          
          {/* Hide controls button - sticky at bottom */}
          <div className="border-t border-border/60 bg-white/90 backdrop-blur p-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="w-full inline-flex items-center gap-2 rounded-lg border border-border/70 bg-white px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/40 transition shadow-sm"
            >
              <PanelLeftClose className="h-5 w-5" /> Hide controls
            </button>
          </div>
        </div>
        
        {/* Show controls button - appears when sidebar is closed */}
        {!sidebarOpen && (
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="fixed top-20 left-6 z-50 inline-flex items-center gap-2 rounded-lg border border-border/70 bg-white px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/40 transition shadow-sm"
          >
            <PanelLeftOpen className="h-5 w-5" /> Show controls
          </button>
        )}
      </main>

      <div
        className={cn(
          'pointer-events-none fixed inset-0 z-30 bg-slate-900/40 opacity-0 transition-opacity duration-300',
          sidebarOpen ? 'pointer-events-auto opacity-100 lg:pointer-events-none lg:opacity-0' : '',
        )}
        onClick={() => setSidebarOpen(false)}
      />
    </div>
  )
}

export default App

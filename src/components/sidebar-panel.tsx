import { useState, type ReactNode } from 'react'
import { RotateCcw } from 'lucide-react'

import { cn } from '@/lib/utils'

export type SidebarPanelProps = {
  title: string
  subtitle: string
  className?: string
  children: ReactNode
  onReset?: () => void
}

export function SidebarPanel({ title, subtitle, className, children, onReset }: SidebarPanelProps) {
  return (
    <aside
      className={cn(
        'w-full border-b border-border/60 bg-muted/40 px-4 py-6 sm:px-6 sm:py-8 lg:w-10/12 lg:border-b-0 lg:border-r',
        'lg:sticky lg:top-4 lg:h-[calc(100vh-48px)]',
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 overflow-y-auto pb-10 pr-1 pe-2 lg:h-full lg:pb-8 lg:pr-4">
        <header className="space-y-2 bg-muted/60 p-4 rounded-xl border border-dashed border-border/60 shadow-sm">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold">{subtitle}</h2>
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-white px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted/40 transition shadow-sm"
                title="Reset to defaults"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Configure your style system step by step. Each block corresponds to a section in the
            generated prompt and live preview.
          </p>
        </header>
        <div className="space-y-4">{children}</div>
      </div>
    </aside>
  )
}

export type SidebarSectionProps = {
  title: string
  description: string
  status?: 'todo' | 'in-progress' | 'done'
  children?: ReactNode
  defaultOpen?: boolean
  isOpen?: boolean
  onToggle?: () => void
}

export function SidebarSection({
  title,
  description,
  children,
  defaultOpen = false,
  isOpen,
  onToggle,
}: SidebarSectionProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const open = isOpen ?? internalOpen

  const handleToggle = () => {
    if (onToggle) {
      onToggle()
    } else {
      setInternalOpen((prev) => !prev)
    }
  }

  return (
    <section className="rounded-xl border-2 border-border bg-background transition hover:border-border/80 shadow-sm">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        onClick={handleToggle}
      >
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <svg
          className={cn('h-4 w-4 text-muted-foreground transition-transform', open ? 'rotate-180' : '')}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div
        className={cn(
          'overflow-hidden px-5 text-sm text-muted-foreground transition-all duration-300 ease-in-out',
          open ? 'max-h-[5000px] pb-5 opacity-100' : 'max-h-0 pb-0 opacity-0',
        )}
        aria-hidden={!open}
      >
        {children}
      </div>
    </section>
  )
}

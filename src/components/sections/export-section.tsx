import { useState } from 'react'

import { useThemeConfig } from '@/features/theme/theme-provider'
import { generateStylePrompt, generateTechnologyPrompt, generateCombinedPrompt, generateAICodePrompt } from '@/lib/prompt-generator'

export function ExportSection() {
  const { config } = useThemeConfig()
  const [stylesText, setStylesText] = useState('')
  const [technologyText, setTechnologyText] = useState('')
  const [combinedText, setCombinedText] = useState('')
  const [aiCodePrompt, setAiCodePrompt] = useState('')
  const [copiedAI, setCopiedAI] = useState(false)

  const handleGenerate = () => {
    const styles = generateStylePrompt(config)
    const technology = generateTechnologyPrompt(config)
    const combined = generateCombinedPrompt(config)
    const aiCode = generateAICodePrompt(config)
    setStylesText(styles)
    setTechnologyText(technology)
    setCombinedText(combined)
    setAiCodePrompt(aiCode)
    setCopiedAI(false)
  }

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleDownloadStyles = () => {
    if (!stylesText) return
    downloadFile(stylesText, 'styles.md')
  }

  const handleDownloadTechnology = () => {
    if (!technologyText) return
    downloadFile(technologyText, 'technology.md')
  }

  const handleDownloadCombined = () => {
    if (!combinedText) return
    downloadFile(combinedText, 'prompt.md')
  }

  const handleCopyAI = async () => {
    if (!aiCodePrompt) return
    try {
      await navigator.clipboard.writeText(aiCodePrompt)
      setCopiedAI(true)
      setTimeout(() => setCopiedAI(false), 2000)
    } catch (error) {
      console.error('Copy failed', error)
    }
  }

  return (
    <div className="space-y-3 text-sm">
      <p className="text-muted-foreground text-xs">
        Generate prompts for AI code editors or download documentation files.
      </p>
      <button
        type="button"
        className="rounded-md bg-foreground px-4 py-2 text-xs font-semibold uppercase tracking-wide text-background hover:opacity-90 transition w-full"
        onClick={handleGenerate}
      >
        Generate Prompts
      </button>
      
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              AI Code Generator <span className="text-primary">(Copy & Paste to AI)</span>
            </label>
            <button
              type="button"
              className="rounded-md border border-border/60 bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleCopyAI}
              disabled={!aiCodePrompt}
            >
              {copiedAI ? '✓ Copied!' : 'Copy Prompt'}
            </button>
          </div>
          <textarea
            className="h-64 w-full rounded-md border border-border/70 bg-white/80 p-3 font-mono text-[10px] leading-relaxed"
            value={aiCodePrompt}
            readOnly
            placeholder="Click Generate Prompts to create an AI-ready code generation prompt..."
          />
          <p className="mt-1 text-[10px] text-muted-foreground">
            Copy this prompt and paste it into your AI code editor (Cursor, Windsurf, etc.) to generate a complete working website.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              prompt.md <span className="text-muted-foreground/60">(Documentation)</span>
            </label>
            <button
              type="button"
              className="text-[10px] text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleDownloadCombined}
              disabled={!combinedText}
            >
              Download
            </button>
          </div>
          <textarea
            className="h-48 w-full rounded-md border border-border/70 bg-white/80 p-3 font-mono text-[10px] leading-relaxed"
            value={combinedText}
            readOnly
            placeholder="Click Generate Prompts to populate..."
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">styles.md</label>
            <button
              type="button"
              className="text-[10px] text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleDownloadStyles}
              disabled={!stylesText}
            >
              Download
            </button>
          </div>
          <textarea
            className="h-40 w-full rounded-md border border-border/70 bg-white/80 p-3 font-mono text-[10px] leading-relaxed"
            value={stylesText}
            readOnly
            placeholder="Click Generate Prompts to populate..."
          />
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">technology.md</label>
            <button
              type="button"
              className="text-[10px] text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleDownloadTechnology}
              disabled={!technologyText}
            >
              Download
            </button>
          </div>
          <textarea
            className="h-40 w-full rounded-md border border-border/70 bg-white/80 p-3 font-mono text-[10px] leading-relaxed"
            value={technologyText}
            readOnly
            placeholder="Click Generate Prompts to populate..."
          />
        </div>
      </div>
    </div>
  )
}

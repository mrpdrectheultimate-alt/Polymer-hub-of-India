'use client'

// src/components/TechnicalMarkdownRenderer.tsx
// Renders deep lesson content with:
// - Unboxed, large, centered KaTeX equations
// - Interactive vector graphs (Stress-Strain, DSC, TGA, Rheology)
// - Dynamic 8-Layer Visual Renderer (Visual Mechanisms, Photos, PFDs, Blueprints)
// - Clean typography (Inter 17px body, Space Grotesk headings, JetBrains Mono data)
// - Sanitized raw HTML/JSX tags prevention
// - Overridden <pre> container to prevent layout shifting & overflow

import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'
import { Copy, Check, BookOpen, Target, Calculator, FlaskConical, Lightbulb, Award, FileText, AlertTriangle } from 'lucide-react'
import DynamicVisualRenderer from '@/components/DynamicVisualRenderer'
import { VisualMechanismDispatcher } from '@/components/VisualMechanismPrimitives'
import {
  InteractiveStressStrainGraph,
  InteractiveRheologyGraph,
  InteractiveDSCGraph,
  InteractiveTGAGraph
} from '@/components/InteractiveEngineeringGraphs'

type Props = {
  content: string
  domainColor?: string
  domainBg?: string
}

// ─── Section icon mapping ──────────────────────────────────────────────────────
function getSectionIcon(heading: string) {
  const h = heading.toLowerCase()
  if (h.includes('learning') || h.includes('objective')) return { icon: Target, color: '#2563EB' }
  if (h.includes('mathematical') || h.includes('formula') || h.includes('calculation') || h.includes('equation')) return { icon: Calculator, color: '#2563EB' }
  if (h.includes('case study') || h.includes('industrial') || h.includes('application')) return { icon: FlaskConical, color: '#EA580C' }
  if (h.includes('gate') || h.includes('exam') || h.includes('question')) return { icon: Award, color: '#F59E0B' }
  if (h.includes('mistake') || h.includes('misconception') || h.includes('common')) return { icon: AlertTriangle, color: '#DC2626' }
  if (h.includes('key takeaway') || h.includes('summary')) return { icon: Lightbulb, color: '#15803D' }
  if (h.includes('standard') || h.includes('astm') || h.includes('iso') || h.includes('bis')) return { icon: FileText, color: '#0D9488' }
  return { icon: BookOpen, color: '#2563EB' }
}

export function sanitizeLatex(text: string): string {
  if (!text) return ''

  let str = text
    .replace(/\x0C/g, '\\f')
    .replace(/\x0D/g, '\\r')
    .replace(/\x08/g, '\\b')
    .replace(/\x09/g, '\\t')
    .replace(/\x0B/g, '\\v')

  // Strip unstyled inline raw markdown Quiz sections (e.g., ## 9. Quiz or ## Self-Assessment Quiz)
  // so they do not render as raw bullet text in body, since InteractiveKnowledgeCheck handles quizzes at the bottom.
  str = str.replace(/##\s*\d*\.?\s*(Quiz|Self-Assessment Quiz|Practice Quiz)[\s\S]*?(?=(##\s*\d*\.|\s*$))/gi, '')

  // Strip raw HTML/JSX div wrapper tags (balanced or unbalanced) so empty callout boxes never render
  str = str.replace(/<div\b[^>]*>/gi, '\n\n')
  str = str.replace(/<\/div>/gi, '\n\n')

  // Auto-wrap un-delimited Flory-Huggins, thermodynamics, or bare math expressions
  str = str.replace(/(\bDelta\s*G_?m?\s*=\s*RT[\s\S]*?\\?right\]|\b\Delta\s*G_?m?\s*=\s*RT[\s\S]*?\))/gi, (match) => {
    if (match.startsWith('$')) return match
    return `$$\n${match}\n$$`
  })

  // Normalize stripped LaTeX tokens if present in bare text
  str = str.replace(/DeltaG_m/g, '\\Delta G_m')
  str = str.replace(/DeltaP/g, '\\Delta P')

  // Target inline math ($...$) and display math ($$...$$) blocks
  // 1. Collapse any multi-backslashes (\\approx, \\textbf, \\frac) into single backslashes for KaTeX
  // 2. Convert invalid LaTeX text-mode \textbf{...} into \mathbf{...} inside KaTeX math mode
  str = str.replace(/(\$\$[\s\S]*?\$\$|\$[^\$\n]+\$)/g, (mathBlock) => {
    let cleanMath = mathBlock.replace(/\\{2,}/g, '\\')
    cleanMath = cleanMath.replace(/\\textbf\{([^}]+)\}/g, '\\mathbf{$1}')
    return cleanMath
  })

  return str
}

// ─── Lightweight Flowchart Renderer for Mermaid `graph TD` / `graph LR` ─────
function parseMermaidToken(raw: string): { id: string; label?: string; shape: 'rect' | 'diamond' | 'round' } {
  const s = raw.trim()
  const diamond = s.match(/^([A-Za-z0-9_]+)\s*\{\s*"?([^"{}]+)"?\s*\}$/)
  if (diamond) return { id: diamond[1], label: diamond[2].trim(), shape: 'diamond' }
  const round = s.match(/^([A-Za-z0-9_]+)\s*\(\s*"?([^"()]+)"?\s*\)$/)
  if (round) return { id: round[1], label: round[2].trim(), shape: 'round' }
  const rect = s.match(/^([A-Za-z0-9_]+)\s*\[\s*"?([^"\[\]]+)"?\s*\]$/)
  if (rect) return { id: rect[1], label: rect[2].trim(), shape: 'rect' }
  return { id: s.replace(/[^A-Za-z0-9_]/g, '') || s, shape: 'rect' }
}

function MermaidFlowchartBlock({ code }: { code: string }) {
  const lines = code.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  const isLR = /^graph\s+LR\b/i.test(lines[0] || '')
  const nodeMap = new Map<string, { id: string; label: string; shape: 'rect' | 'diamond' | 'round' }>()
  const edges: { from: string; to: string; edgeLabel?: string; dashed?: boolean }[] = []

  const registerNode = (tok: ReturnType<typeof parseMermaidToken>) => {
    if (!tok.id) return
    const existing = nodeMap.get(tok.id)
    if (!existing) {
      nodeMap.set(tok.id, { id: tok.id, label: tok.label || tok.id, shape: tok.shape })
    } else if (tok.label && existing.label === existing.id) {
      nodeMap.set(tok.id, { id: tok.id, label: tok.label, shape: tok.shape })
    }
  }

  for (const line of lines.slice(1)) {
    if (/^(%%|subgraph\b|end\b|style\b|classDef\b)/i.test(line)) continue
    const edgeMatch = line.match(/^(.+?)\s*(-->|-.->|==>)\s*(?:\|([^|]+)\|\s*)?(.+)$/)
    if (edgeMatch) {
      const left = parseMermaidToken(edgeMatch[1])
      const dashed = edgeMatch[2] === '-.->'
      const edgeLabel = edgeMatch[3]?.trim()
      const right = parseMermaidToken(edgeMatch[4])
      registerNode(left)
      registerNode(right)
      edges.push({ from: left.id, to: right.id, edgeLabel, dashed })
    } else {
      const single = parseMermaidToken(line)
      if (single.label) registerNode(single)
    }
  }

  const nodes = Array.from(nodeMap.values())
  if (nodes.length === 0) return null

  return (
    <figure className="my-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-4">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
          Process &amp; Mechanism Flowchart
        </span>
        <span className="font-mono text-[10px] text-slate-400 uppercase">
          {isLR ? 'Left-to-Right Sequence' : 'Top-Down Sequence'}
        </span>
      </div>
      <div className={isLR ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3' : 'flex flex-col items-stretch gap-2.5'}>
        {nodes.map((node, idx) => {
          const outgoing = edges.filter((e) => e.from === node.id)
          const showArrowDown = !isLR && idx < nodes.length - 1
          return (
            <div key={node.id} className="flex flex-col items-center">
              <div
                className={`w-full px-4 py-3 border text-xs sm:text-sm font-sans leading-snug text-slate-900 shadow-2xs ${
                  node.shape === 'diamond'
                    ? 'bg-amber-50 border-amber-300 rounded-xl font-semibold text-center'
                    : node.shape === 'round'
                    ? 'bg-emerald-50 border-emerald-200 rounded-full text-center font-medium'
                    : 'bg-slate-50 border-slate-200 rounded-xl'
                }`}
              >
                <span className="font-mono text-[10px] font-bold text-[#2563EB] mr-2">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{node.label}</span>
                {outgoing.some((e) => e.edgeLabel) && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {outgoing
                      .filter((e) => e.edgeLabel)
                      .map((e, eIdx) => (
                        <span
                          key={eIdx}
                          className="inline-block font-mono text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200"
                        >
                          &rarr; {e.edgeLabel}: {nodeMap.get(e.to)?.label || e.to}
                        </span>
                      ))}
                  </div>
                )}
              </div>
              {showArrowDown && (
                <div className="text-slate-400 font-mono text-xs leading-none py-1 select-none" aria-hidden="true">
                  &#8595;
                </div>
              )}
            </div>
          )
        })}
      </div>
    </figure>
  )
}

export default function TechnicalMarkdownRenderer({ content, domainColor = '#2563EB' }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Sanitize raw leaked debug/HTML wrapper tags and fix KaTeX LaTeX backslashes
  const sanitizedContent = sanitizeLatex(content || '')

  return (
    <div className="lesson-content space-y-6 max-w-full overflow-hidden">
      {/* Copy quick action */}
      <div className="flex justify-end -mb-2">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-[12px] font-bold text-slate-700 hover:text-slate-900 hover:border-slate-500 transition-all shadow-xs cursor-pointer"
        >
          {copied ? <><Check className="w-3.5 h-3.5 text-emerald-600" /> Copied Text</> : <><Copy className="w-3.5 h-3.5 text-slate-500" /> Copy Text</>}
        </button>
      </div>

      <div className="prose prose-slate max-w-none text-slate-800 leading-[1.75]">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[[rehypeKatex, { throwOnError: false, errorColor: '#DC2626' }]]}
          components={{
            // ── Override PRE to avoid dark container wrapping & pre-formatted layout breaking ──
            pre: ({ children }) => (
              <div className="my-6 w-full max-w-full overflow-hidden">
                {children}
              </div>
            ),

            div: ({ className, children, ...props }) => {
              const cls = (className || (props as Record<string, string>).class || '').toLowerCase()

              if (cls.includes('problem-statement') || cls.includes('worked-example')) {
                return (
                  <div className="my-6 p-5 sm:p-6 bg-amber-50/90 border-l-4 border-amber-600 rounded-2xl shadow-xs font-sans text-slate-900 border border-amber-200/80">
                    {children}
                  </div>
                )
              }
              if (cls.includes('solution-step') || cls.includes('solution-box')) {
                return (
                  <div className="my-4 p-5 sm:p-6 bg-emerald-50/90 border-l-4 border-emerald-600 rounded-2xl shadow-xs font-sans text-slate-900 border border-emerald-200/80">
                    {children}
                  </div>
                )
              }
              if (cls.includes('callout') || cls.includes('highlight-box') || cls.includes('formula-box')) {
                return (
                  <div className="my-6 p-5 sm:p-6 bg-blue-50/80 border-l-4 border-[#2563EB] rounded-2xl shadow-xs font-sans text-slate-900 border border-blue-200/80">
                    {children}
                  </div>
                )
              }
              return <div className={className}>{children}</div>
            },

            // ── Headings ───────────────────────────────────────────────────────
            h1: ({ children }) => (
              <h1 className="font-display text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-6 mt-8 border-b border-slate-200 pb-3">
                {children}
              </h1>
            ),

            h2: ({ children }) => {
              const text = String(children)
              const { icon: Icon, color } = getSectionIcon(text)
              return (
                <div className="mt-12 mb-5 pt-6 border-t border-slate-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: color }}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 leading-snug m-0">
                      {children}
                    </h2>
                  </div>
                </div>
              )
            },

            h3: ({ children }) => (
              <h3 className="font-display text-xl md:text-2xl font-bold text-slate-900 mt-8 mb-3 flex items-center gap-2.5">
                <span className="w-2 h-5 rounded-full flex-shrink-0" style={{ backgroundColor: domainColor }} />
                <span>{children}</span>
              </h3>
            ),

            h4: ({ children }) => (
              <h4 className="font-mono text-xs font-bold text-slate-600 uppercase tracking-wider mt-5 mb-2">
                {children}
              </h4>
            ),

            // ── Paragraphs & Math Containers ────────────────────────────────────
            p: ({ node, children }) => {
              const hastChildren = (node as { children?: Array<{ tagName?: string }> } | undefined)?.children
              const hasHastBlockOrImg = hastChildren?.some(
                (c) => c.tagName === 'img' || c.tagName === 'pre' || c.tagName === 'div' || c.tagName === 'table' || c.tagName === 'section'
              )
              const childArr = React.Children.toArray(children)
              const hasBlockOrMath =
                Boolean(hasHastBlockOrImg) ||
                childArr.some((child) => {
                  if (typeof child === 'string' && (child.includes('$') || child.includes('\\('))) return true
                  if (React.isValidElement(child)) {
                    const t = child.type
                    if (t === 'div' || t === 'pre' || t === 'table' || t === 'section' || t === 'figure') return true
                    const props = child.props as { className?: string; src?: string }
                    if (props?.src) return true
                    const cn = props?.className || ''
                    if (cn.includes('formula-block') || cn.includes('katex-display') || cn.includes('math-display')) return true
                  }
                  return false
                })
              if (hasBlockOrMath) {
                return (
                  <div className="math-paragraph my-4 w-full max-w-full overflow-x-auto mobile-touch-scroll py-1">
                    {children}
                  </div>
                )
              }
              return <p className="text-slate-700 leading-[1.75] mb-5 text-[17px] sm:text-[18px] font-sans">{children}</p>
            },

            // ── Tables ─────────────────────────────────────────────────────────
            table: ({ children }) => (
              <div className="overflow-x-auto mobile-touch-scroll my-6 border border-slate-200/90 rounded-xl bg-white shadow-xs">
                <table className="w-full border-collapse font-sans text-xs sm:text-sm tech-table">{children}</table>
              </div>
            ),
            thead: ({ children }) => (
              <thead className="bg-slate-50 border-b border-slate-200">{children}</thead>
            ),
            th: ({ children }) => (
              <th className="px-4 py-3 text-left font-mono font-bold text-slate-900 text-xs uppercase tracking-wider border-r border-slate-200 last:border-r-0">
                {children}
              </th>
            ),
            tr: ({ children }) => (
              <tr className="border-b border-slate-100 hover:bg-blue-50/30 transition-colors last:border-b-0">{children}</tr>
            ),
            td: ({ children }) => (
              <td className="px-4 py-3 text-slate-700 border-r border-slate-100 last:border-r-0 align-top font-sans">{children}</td>
            ),

            // ── Images ─────────────────────────────────────────────────────────
            img: ({ src, alt }) => (
              <figure className="my-6 border border-slate-200 bg-white p-3 rounded-2xl shadow-xs max-w-full overflow-hidden">
                <div className="w-full overflow-hidden rounded-xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt || 'Polymer Engineering Diagram'}
                    className="max-h-[360px] w-auto object-contain hover:scale-[1.01] transition-transform duration-200 max-w-full"
                  />
                </div>
                {alt && (
                  <figcaption className="mt-2 font-mono text-[11px] font-bold text-slate-500 text-center tracking-wide border-t border-slate-100 pt-2">
                    {alt}
                  </figcaption>
                )}
              </figure>
            ),

            // ── Code blocks & Dynamic Vector Engineering Graphs ─────────────────
            code: ({ className, children }) => {
              const isBlock = className?.includes('language-')
              const rawCode = String(children).trim()
              const isDisplayMath = className?.includes('math-display')
              const isInlineMath = (className?.includes('math') || className?.includes('katex')) && !isDisplayMath

              if (isDisplayMath) {
                return (
                  <div className="formula-block my-5 w-full max-w-full overflow-x-auto py-2 px-1 mobile-touch-scroll">
                    <div className="katex-display-wrapper text-center">
                      {children}
                    </div>
                  </div>
                )
              }

              if (isInlineMath) {
                return <span className="math-inline">{children}</span>
              }

              if (isBlock && className) {
                const lang = className.replace('language-', '').trim().toLowerCase()

                if (lang === 'mermaid') {
                  return <MermaidFlowchartBlock code={rawCode} />
                }

                // Dynamic 8-Layer Visual Renderer (Visual 1, 2, 3, 4 standard code blocks)
                if (
                  lang === 'visual-mechanism' ||
                  lang === 'industrial-photograph' ||
                  lang === 'process-flow' ||
                  lang === 'industrial-blueprint' ||
                  lang.startsWith('visual-') ||
                  lang.startsWith('industrial-') ||
                  lang.startsWith('process-')
                ) {
                  return <DynamicVisualRenderer type={lang} data={rawCode} />
                }

                // Interactive Stress-Strain Laboratory Graph (ASTM D638 / ISO 527)
                if (lang === 'graph-stress-strain') {
                  const parts = rawCode.split('|')
                  const material = parts[0] || 'Semi-Crystalline Polymer (PP/HDPE)'
                  return <InteractiveStressStrainGraph material={material} />
                }

                // Interactive Melt Rheology Graph
                if (lang === 'graph-viscosity' || lang === 'graph-rheology') {
                  return <InteractiveRheologyGraph />
                }

                // Interactive DSC Thermal Analysis Graph
                if (lang === 'graph-dsc' || lang === 'dsc') {
                  return <InteractiveDSCGraph />
                }

                // Interactive TGA Thermal Analysis Graph
                if (lang === 'graph-tga' || lang === 'tga') {
                  return <InteractiveTGAGraph />
                }

                // Mechanism & Chemical SVGs
                if (lang.startsWith('mechanism') || lang.startsWith('diagram') || lang.startsWith('primitive')) {
                  return <VisualMechanismDispatcher mechanism={lang} />
                }

                // Editorial code container with horizontal scroll
                return (
                  <div className="my-5 rounded-2xl border border-slate-200 overflow-hidden bg-slate-900 text-slate-100 shadow-md max-w-full">
                    <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800 text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                      <span>{lang}</span>
                    </div>
                    <div className="p-4 overflow-x-auto font-mono text-xs text-slate-100 leading-relaxed mobile-touch-scroll">
                      <code>{children}</code>
                    </div>
                  </div>
                )
              }

              return (
                <code className="font-mono text-xs font-bold text-[#2563EB] bg-blue-50/80 px-1.5 py-0.5 rounded border border-blue-200/60">
                  {children}
                </code>
              )
            },

            // ── Lists ──────────────────────────────────────────────────────────
            ul: ({ children }) => (
              <ul className="my-4 space-y-2 pl-2 list-none">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="my-4 space-y-2 pl-2 list-decimal list-inside">{children}</ol>
            ),
            li: ({ children }) => (
              <li className="flex items-start gap-2.5 text-slate-700 text-[17px] sm:text-[18px] leading-[1.75]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2.5 flex-shrink-0" />
                <span className="flex-1">{children}</span>
              </li>
            ),

            // ── Blockquotes ────────────────────────────────────────────────────
            blockquote: ({ children }) => (
              <div className="my-5 p-4 sm:p-5 rounded-2xl border-l-4 border-l-[#2563EB] bg-blue-50/70 border border-blue-200/80 shadow-xs font-sans text-slate-800 max-w-full">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mb-1.5 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-[#2563EB]" />
                  Engineering Note &amp; Problem Analysis
                </div>
                <div className="text-sm sm:text-base leading-relaxed text-slate-800">{children}</div>
              </div>
            )
          }}
        >
          {sanitizedContent}
        </ReactMarkdown>
      </div>
    </div>
  )
}

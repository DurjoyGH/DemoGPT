'use client'

import { cn } from '@/lib/utils'
import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface FormattedMessageProps {
  content: string
  className?: string
}

// Simple syntax highlighting for common languages
const syntaxHighlight = (code: string, language: string) => {
  if (!language) return code

  // Escape HTML first
  let highlightedCode = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Create markers to prevent overlapping highlights
  const markers: { start: number; end: number; replacement: string }[] = []

  // JavaScript/TypeScript patterns - order matters, more specific first
  const jsPatterns = [
    { pattern: /\/\/.*$/gm, className: 'text-gray-400 italic' },
    { pattern: /\/\*[\s\S]*?\*\//g, className: 'text-gray-400 italic' },
    { pattern: /"[^"]*"/g, className: 'text-green-400' },
    { pattern: /'[^']*'/g, className: 'text-green-400' },
    { pattern: /`[^`]*`/g, className: 'text-green-400' },
    { pattern: /\b(const|let|var|function|return|if|else|for|while|class|import|export|from|default|async|await|try|catch|finally)\b/g, className: 'text-purple-400' },
    { pattern: /\b(true|false|null|undefined)\b/g, className: 'text-orange-400' },
    { pattern: /\b\d+\.?\d*\b/g, className: 'text-blue-400' },
    { pattern: /[{}[\]()]/g, className: 'text-yellow-400' },
    { pattern: /[=+\-*/%<>!&|]/g, className: 'text-red-400' },
  ]

  // Find all matches first
  jsPatterns.forEach(({ pattern, className }) => {
    let match
    while ((match = pattern.exec(highlightedCode)) !== null) {
      const start = match.index
      const end = match.index + match[0].length
      
      // Check if this overlaps with existing markers
      const overlaps = markers.some(marker => 
        (start >= marker.start && start < marker.end) ||
        (end > marker.start && end <= marker.end) ||
        (start <= marker.start && end >= marker.end)
      )
      
      if (!overlaps) {
        markers.push({
          start,
          end,
          replacement: `<span class="${className}">${match[0]}</span>`
        })
      }
    }
  })

  // Sort markers by start position (reverse order for replacement)
  markers.sort((a, b) => b.start - a.start)

  // Apply replacements
  markers.forEach(marker => {
    highlightedCode = 
      highlightedCode.slice(0, marker.start) + 
      marker.replacement + 
      highlightedCode.slice(marker.end)
  })

  return highlightedCode
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const lines = code.split('\n')
  const highlightedCode = syntaxHighlight(code, language)

  return (
    <div className="my-4 rounded-lg overflow-hidden border border-[#0077b6] bg-gray-900 shadow-lg">
      {/* Header with filename and copy button */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-[#0077b6]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          {language && (
            <span className="text-sm font-medium text-gray-300 ml-2">
              {language}
            </span>
          )}
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-white transition-colors rounded hover:bg-gray-700"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      
      {/* Code Content */}
      <div className="relative">
        <div className="flex">
          {/* Line numbers */}
          <div className="bg-gray-800 px-3 py-4 text-right border-r border-[#0077b6]">
            {lines.map((_, index) => (
              <div key={index} className="text-xs text-gray-500 leading-6 font-mono">
                {index + 1}
              </div>
            ))}
          </div>
          
          {/* Code */}
          <div className="flex-1 p-4 overflow-x-auto">
            <pre className="text-sm font-mono leading-6">
              <code 
                className="text-gray-100"
                dangerouslySetInnerHTML={{ __html: highlightedCode }}
              />
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}

function InlineCode({ code }: { code: string }) {
  return (
    <code className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-red-600 dark:text-red-400 font-mono text-sm rounded border">
      {code}
    </code>
  )
}

export function FormattedMessage({ content, className }: FormattedMessageProps) {
  // Split content by code blocks (text between ```)
  const parts = content.split(/(```[\s\S]*?```|`[^`]+`)/g)
  
  return (
    <div className={cn("text-sm", className)}>
      {parts.map((part, index) => {
        // Multi-line code block (```)
        if (part.startsWith('```') && part.endsWith('```')) {
          const code = part.slice(3, -3).trim()
          const lines = code.split('\n')
          const firstLine = lines[0]?.trim()
          const language = firstLine?.match(/^[a-zA-Z]+$/) ? firstLine : ''
          const codeContent = language ? lines.slice(1).join('\n') : code
          
          return (
            <CodeBlock 
              key={index} 
              code={codeContent} 
              language={language || 'javascript'} 
            />
          )
        }
        
        // Inline code (`)
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          const code = part.slice(1, -1)
          return <InlineCode key={index} code={code} />
        }
        
        // Regular text with line breaks preserved
        return (
          <span key={index} className="whitespace-pre-wrap">
            {part}
          </span>
        )
      })}
    </div>
  )
}

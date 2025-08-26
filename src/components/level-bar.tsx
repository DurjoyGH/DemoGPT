'use client'

import { Emotion } from '@/types'
import { cn } from '@/lib/utils'

interface LevelBarProps {
  emotions: Emotion[]
  className?: string
  role?: 'user' | 'assistant'
}

export function LevelBar({ emotions, className, role = 'assistant' }: LevelBarProps) {
  if (!emotions || emotions.length === 0) return null

  const getProgressColor = (confidence: number) => {
    if (confidence >= 80) return 'bg-green-500'
    if (confidence >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getBackgroundColor = () => {
    return role === 'assistant' ? '#002a67' : '#071a3f'
  }

  return (
    <div 
      className={cn("mt-2 p-2 rounded-md border border-muted/30", className)}
      style={{ backgroundColor: getBackgroundColor() }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs">
        {emotions.map((emotion, index) => (
          <div key={index} className="flex items-center gap-2 w-full sm:w-auto">
            <span className="font-medium text-xs sm:text-sm flex-shrink-0" style={{ color: '#0096c7' }}>
              {emotion.label}
            </span>
            <div className="flex items-center gap-1 flex-1 sm:flex-initial">
              <div className="w-full max-w-[4rem] sm:w-16 h-2 bg-gray-300 dark:bg-gray-600 rounded-full">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    getProgressColor(emotion.confidence)
                  )}
                  style={{ 
                    width: `${emotion.confidence}%`,
                    display: 'block'
                  }}
                />
              </div>
              <span className="font-bold text-xs min-w-[2rem] flex-shrink-0" style={{ color: '#0096c7' }}>
                {emotion.confidence}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

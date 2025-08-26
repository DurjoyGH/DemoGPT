'use client'

import { Badge } from '@/components/ui/badge'
import { Emotion } from '@/types'
import { cn } from '@/lib/utils'

interface EmotionDisplayProps {
  emotions: Emotion[]
  className?: string
}

export function EmotionDisplay({ emotions, className }: EmotionDisplayProps) {
  if (!emotions || emotions.length === 0) return null

  const getEmotionColor = (confidence: number) => {
    if (confidence >= 80) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    if (confidence >= 60) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }

  return (
    <div className={cn("flex flex-wrap gap-1 mt-2", className)}>
      {emotions.map((emotion, index) => (
        <Badge
          key={index}
          variant="outline"
          className={cn(
            "text-xs px-2 py-1 break-words",
            getEmotionColor(emotion.confidence)
          )}
        >
          {emotion.label} {emotion.confidence}%
        </Badge>
      ))}
    </div>
  )
}

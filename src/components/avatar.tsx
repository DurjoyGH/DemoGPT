'use client'

import Image from 'next/image'
import { Bot } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AvatarProps {
  role: 'user' | 'assistant'
  className?: string
}

export function Avatar({ role, className }: AvatarProps) {
  if (role === 'user') {
    return (
      <div className={cn("w-8 h-8 rounded-full overflow-hidden border-2 border-primary/20", className)}>
        <Image
          src="/user-photo.jpg"
          alt="User"
          width={32}
          height={32}
          className="w-full h-full object-cover"
        />
      </div>
    )
  }

  return (
    <div className={cn("w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-sm", className)}>
      <Bot className="w-4 h-4 text-white" />
    </div>
  )
}

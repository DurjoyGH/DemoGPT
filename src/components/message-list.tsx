'use client'

import { useEffect, useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Message } from '@/types'
import { formatTime, cn } from '@/lib/utils'
import { LevelBar } from '@/components/level-bar'
import { Avatar } from '@/components/avatar'
import { FormattedMessage } from '@/components/formatted-message'

interface MessageListProps {
  messages: Message[]
  isLoading: boolean
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div 
      ref={scrollRef}
      className="h-full overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-[#252743] rounded-t-xl"
    >
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn(
            "flex w-full gap-2 sm:gap-3",
            message.role === 'user' ? 'justify-end' : 'justify-start'
          )}
        >
          {message.role === 'assistant' && (
            <div className="flex-shrink-0">
              <Avatar role={message.role} />
            </div>
          )}
          <div className={cn(
            "max-w-[85%] sm:max-w-[80%]",
            message.role === 'user' ? 'items-end' : 'items-start'
          )}>
            <Card className={cn(
              message.role === 'user' 
                ? 'bg-[#003566] text-white' 
                : 'bg-[#001d3d] text-white'
            )}>
              <CardContent className="p-2 sm:p-3">
                {message.role === 'assistant' ? (
                  <FormattedMessage content={message.content} />
                ) : (
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                )}
                {message.emotions && (
                  <LevelBar 
                    emotions={message.emotions} 
                    role={message.role}
                    className="mt-2"
                  />
                )}
                <div className="flex justify-end mt-2">
                  <span className="text-xs" style={{ color: '#caf0f8' }}>
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
          {message.role === 'user' && (
            <div className="flex-shrink-0">
              <Avatar role={message.role} />
            </div>
          )}
        </div>
      ))}
      
      {isLoading && (
        <div className="flex justify-start">
          <div className="max-w-[80%] space-y-2">
            <div className="flex items-center gap-2">
              <Avatar role="assistant" />
              <span className="text-xs text-white/70">Assistant is typing...</span>
            </div>
            <Card className="bg-[#001d3d] text-white">
              <CardContent className="p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

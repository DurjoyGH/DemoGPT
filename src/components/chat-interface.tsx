'use client'

import { Card } from '@/components/ui/card'
import { MessageList } from '@/components/message-list'
import { PromptInput } from '@/components/prompt-input'
import { Message } from '@/types'

interface ChatInterfaceProps {
  messages: Message[]
  onSendMessage: (message: string) => void
  isLoading: boolean
}

export function ChatInterface({ messages, onSendMessage, isLoading }: ChatInterfaceProps) {
  return (
    <Card className="h-[500px] sm:h-[600px] flex flex-col bg-[#252743] border-[#0077b6] rounded-xl overflow-hidden mx-2 sm:mx-0">
      <div className="flex-1 overflow-hidden rounded-t-xl">
        <MessageList messages={messages} isLoading={isLoading} />
      </div>
      <div className="border-t border-[#0077b6] p-3 sm:p-4">
        <PromptInput 
          onSubmit={onSendMessage} 
          disabled={isLoading}
          placeholder="Type your message here..."
        />
      </div>
    </Card>
  )
}

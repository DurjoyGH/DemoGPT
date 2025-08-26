'use client'

import { useState } from 'react'
import { ChatInterface } from '@/components/chat-interface'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Message } from '@/types'
import { generateId } from '@/lib/utils'
import { knowledgeBase, searchKnowledgeBase, generateFallbackResponse } from '@/lib/knowledge-base'

export default function Home() {
  // Initialize with a simple hello message
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! 👋 I'm your DemoGPT. How can I help you today?",
      role: 'assistant',
      timestamp: new Date(),
      emotions: [
        { label: "Friendliness", confidence: 95 },
        { label: "Helpfulness", confidence: 90 },
        { label: "Enthusiasm", confidence: 85 }
      ]
    }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const generateUserEmotions = (content: string) => {
    const lowerContent = content.toLowerCase()
    
    // Define emotion patterns based on content
    const emotionPatterns = [
      // Confusion/difficulty patterns
      {
        keywords: ['confused', 'stuck', 'problem', 'issue', 'error', 'help', 'difficult'],
        emotions: [
          { label: "Confusion", confidence: Math.floor(Math.random() * 20) + 70 },
          { label: "Frustration", confidence: Math.floor(Math.random() * 25) + 60 },
          { label: "Determination", confidence: Math.floor(Math.random() * 20) + 65 }
        ]
      },
      // Learning/curiosity patterns
      {
        keywords: ['how', 'what', 'why', 'learn', 'understand', 'explain'],
        emotions: [
          { label: "Curiosity", confidence: Math.floor(Math.random() * 20) + 80 },
          { label: "Eagerness", confidence: Math.floor(Math.random() * 25) + 70 },
          { label: "Focus", confidence: Math.floor(Math.random() * 15) + 75 }
        ]
      },
      // Positive/understanding patterns
      {
        keywords: ['thanks', 'great', 'awesome', 'perfect', 'got it', 'understand', 'clear'],
        emotions: [
          { label: "Satisfaction", confidence: Math.floor(Math.random() * 15) + 85 },
          { label: "Appreciation", confidence: Math.floor(Math.random() * 20) + 75 },
          { label: "Understanding", confidence: Math.floor(Math.random() * 10) + 80 }
        ]
      },
      // Technical/specific questions
      {
        keywords: ['state', 'component', 'function', 'code', 'implement', 'build'],
        emotions: [
          { label: "Technical Interest", confidence: Math.floor(Math.random() * 20) + 75 },
          { label: "Problem-solving", confidence: Math.floor(Math.random() * 25) + 70 },
          { label: "Engagement", confidence: Math.floor(Math.random() * 15) + 80 }
        ]
      }
    ]

    // Find matching pattern
    for (const pattern of emotionPatterns) {
      if (pattern.keywords.some(keyword => lowerContent.includes(keyword))) {
        return pattern.emotions
      }
    }

    // Default emotions if no pattern matches
    return [
      { label: "Curiosity", confidence: Math.floor(Math.random() * 20) + 70 },
      { label: "Engagement", confidence: Math.floor(Math.random() * 25) + 65 },
      { label: "Interest", confidence: Math.floor(Math.random() * 20) + 60 }
    ]
  }

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: generateId(),
      content,
      role: 'user',
      timestamp: new Date(),
      emotions: generateUserEmotions(content)
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    // Search knowledge base for relevant answer
    setTimeout(() => {
      const foundAnswer = searchKnowledgeBase(content)
      let aiMessage: Message
      
      if (foundAnswer) {
        // Use the found answer but with new ID and timestamp
        aiMessage = {
          ...foundAnswer,
          id: generateId(),
          timestamp: new Date()
        }
      } else {
        // Use fallback response
        aiMessage = generateFallbackResponse()
      }
      
      setMessages(prev => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const resetConversation = () => {
    setMessages([
      {
        id: '1',
        content: "Hello! 👋 I'm your DemoGPT. How can I help you today?",
        role: 'assistant',
        timestamp: new Date(),
        emotions: [
          { label: "Friendliness", confidence: 95 },
          { label: "Helpfulness", confidence: 90 },
          { label: "Enthusiasm", confidence: 85 }
        ]
      }
    ])
  }

  return (
    <main className="container mx-auto px-6 sm:px-4 py-6 sm:py-8 max-w-6xl">
      <div className="mb-6 sm:mb-8 text-center">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 sm:gap-0 mb-6 sm:mb-4">
          <div className="hidden sm:block flex-1"></div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent sm:flex-1">
            DemoGPT
          </h1>
          <div className="sm:flex-1 flex justify-center sm:justify-end">
            <Button 
              variant="outline" 
              onClick={resetConversation}
              className="text-sm bg-[#003049] hover:bg-[#002236] text-white border-[#003049] hover:border-[#002236] px-4 py-2"
            >
              Reset Chat
            </Button>
          </div>
        </div>
      </div>

      <ChatInterface
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
    </main>
  )
}

'use client'

import { useState, KeyboardEvent, ChangeEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PromptInputProps } from '@/types'
import { Send } from 'lucide-react'

export function PromptInput({ onSubmit, disabled, placeholder }: PromptInputProps) {
  const [input, setInput] = useState('')

  const handleSubmit = () => {
    if (input.trim() && !disabled) {
      onSubmit(input.trim())
      setInput('')
    }
  }

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  return (
    <div className="flex gap-2">
      <Input
        value={input}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 transition-colors duration-200 hover:border-[#90e0ef] focus:border-[#90e0ef]"
        style={{ borderColor: '#48cae4' }}
      />
      <Button 
        onClick={handleSubmit} 
        disabled={disabled || !input.trim()}
        size="icon"
        className="bg-[#6900ec] hover:bg-[#5500c4] text-white border-[#6900ec] hover:border-[#5500c4]"
      >
        <Send className="h-4 w-4" />
      </Button>
    </div>
  )
}

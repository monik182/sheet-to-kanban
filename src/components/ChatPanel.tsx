import { useState, useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { ClaudeModel } from '../types'
import { useChatSession } from '../hooks/useChatSession'
import { Button } from '@/components/ui/pixel/button'
import { Textarea } from '@/components/ui/pixel/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/pixel/select'

interface ChatPanelProps {
  claudeApiKey: string
  initialPrompt?: string
  onClose: () => void
}

export function ChatPanel({ claudeApiKey, initialPrompt, onClose }: ChatPanelProps) {
  const { messages, isLoading, model, setModel, sendMessage } = useChatSession(claudeApiKey)
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (initialPrompt && !hasInitialized.current) {
      hasInitialized.current = true
      sendMessage(initialPrompt)
    }
  }, [initialPrompt, sendMessage])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSend = () => {
    const text = input.trim()
    if (!text || isLoading) return
    setInput('')
    sendMessage(text)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-background">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-foreground bg-primary px-3 py-2">
        <span className="font-pixel text-base leading-none text-foreground">Chat with AI</span>
        <div className="flex items-center gap-2">
          <Select value={model} onValueChange={(v) => setModel(v as ClaudeModel)}>
            <SelectTrigger aria-label="Model" className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="claude-sonnet-5-5">Sonnet 5.5</SelectItem>
              <SelectItem value="claude-opus-5-5">Opus 5.5</SelectItem>
              <SelectItem value="claude-haiku-5-5">Haiku 5.5</SelectItem>
            </SelectContent>
          </Select>
          <Button
            onClick={onClose}
            variant="secondary"
            size="icon"
            title="Close chat"
            aria-label="Close chat"
          >
            <X size={16} />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 px-scroll">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-3 py-2 text-sm font-body whitespace-pre-wrap break-words border-2 ${
                msg.isError
                  ? 'bg-red-50 border-red-400 text-red-700'
                  : msg.role === 'user'
                    ? 'bg-[var(--primary)]/20 border-[var(--foreground)] text-[var(--foreground)]'
                    : 'bg-white border-[var(--foreground)] text-[var(--foreground)]'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[85%] px-3 py-2 text-sm font-body border-2 border-[var(--foreground)] bg-white text-[var(--muted-foreground)]">
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 border-t-2 border-foreground bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="Type a message..."
            rows={2}
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            variant="success"
            className="self-end"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  )
}

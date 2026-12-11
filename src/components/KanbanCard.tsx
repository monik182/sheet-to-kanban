import { useState } from 'react'
import { Check, Copy, Pencil, Sparkles } from 'lucide-react'
import type { SheetCard } from '../types'
import { getPriorityColor } from '../utils/constants'
import { Card, CardContent } from '@/components/ui/pixel/card'
import { Badge } from '@/components/ui/pixel/badge'
import { Button } from '@/components/ui/pixel/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/pixel/select'

interface KanbanCardProps {
  card: SheetCard
  columns: string[]
  onDragStart: (cardId: string) => void
  onDragEnd: () => void
  onEdit: (card: SheetCard) => void
  onBuildWithAI: (card: SheetCard) => void
  onStatusChange?: (card: SheetCard, newStatus: string) => void
}

export function KanbanCard({ card, columns, onDragStart, onDragEnd, onEdit, onBuildWithAI, onStatusChange }: KanbanCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const parts: string[] = [card.name]
    if (card._tags.length > 0) parts.push(`Tags: ${card._tags.join(', ')}`)
    if (card.observation) parts.push(`Observations: ${card.observation}`)
    navigator.clipboard.writeText(parts.join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const isSaas = card.canBeSaas.toLowerCase() === 'yes'

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', card._id)
        e.dataTransfer.effectAllowed = 'move'
        onDragStart(card._id)
      }}
      onDragEnd={onDragEnd}
      className="cursor-grab transition-transform duration-100 active:cursor-grabbing active:opacity-60 md:hover:-translate-y-0.5"
    >
      <Card>
        <CardContent>
          <div className="flex items-start justify-between gap-2">
            <h3
              className="min-w-0 break-words text-sm font-semibold leading-snug text-foreground"
              onClick={() => onEdit(card)}
            >
              {card.name}
            </h3>
            <span className={`shrink-0 border-2 border-foreground px-1 font-body text-[11px] font-bold leading-snug ${getPriorityColor(card._priority)}`}>
              P{card._priority}
            </span>
          </div>

          {card.observation && (
            <p className="mt-1.5 line-clamp-2 font-body text-xs leading-relaxed text-muted-foreground">
              {card.observation}
            </p>
          )}

          {(card._tags.length > 0 || isSaas) && (
            <div className="mt-2 flex flex-wrap gap-1">
              {card._tags.map(tag => (
                <Badge key={tag} className="bg-gray-100 text-[10px]">{tag}</Badge>
              ))}
              {isSaas && (
                <Badge variant="accent" className="text-[10px]">SaaS</Badge>
              )}
            </div>
          )}

          <div className="mt-2.5 flex items-center gap-2">
            {onStatusChange && (
              <div className="min-w-0 flex-1 md:hidden">
                <Select value={card.status} onValueChange={(v) => onStatusChange(card, v)}>
                  <SelectTrigger aria-label="Move to column" className="max-md:h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {columns.map(col => (
                      <SelectItem key={col} value={col}>{col}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="ml-auto flex shrink-0 gap-1.5">
              <Button size="icon" variant="default" className="max-md:size-9" onClick={() => onBuildWithAI(card)} title="Build with AI" aria-label="Build with AI">
                <Sparkles size={14} />
              </Button>
              <Button size="icon" variant="default" className="max-md:size-9" onClick={handleCopy} title="Copy to clipboard" aria-label="Copy to clipboard">
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </Button>
              <Button size="icon" variant="default" className="max-md:size-9" onClick={() => onEdit(card)} title="Edit item" aria-label="Edit item">
                <Pencil size={14} />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

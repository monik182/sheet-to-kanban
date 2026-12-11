import { useRef, useState } from 'react'
import type { SheetCard } from '../types'
import { getColumnColor } from '../utils/constants'
import { KanbanCard } from './KanbanCard'

interface KanbanColumnProps {
  status: string
  columns: string[]
  cards: SheetCard[]
  onDrop: (cardId: string, newStatus: string) => void
  onDragStart: (cardId: string) => void
  onDragEnd: () => void
  onEdit: (card: SheetCard) => void
  onBuildWithAI: (card: SheetCard) => void
  onStatusChange?: (card: SheetCard, newStatus: string) => void
}

export function KanbanColumn({ status, columns, cards, onDrop, onDragStart, onDragEnd, onEdit, onBuildWithAI, onStatusChange }: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const dragCounter = useRef(0)
  const color = getColumnColor(status)

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current++
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    dragCounter.current--
    if (dragCounter.current === 0) {
      setIsDragOver(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current = 0
    setIsDragOver(false)
    const cardId = e.dataTransfer.getData('text/plain')
    if (cardId) {
      onDrop(cardId, status)
    }
  }

  const displayName = status.charAt(0).toUpperCase() + status.slice(1)

  return (
    <div
      className={`flex w-full flex-col border-2 transition-colors duration-150 md:min-h-0 md:w-[280px] md:min-w-[280px] ${
        isDragOver
          ? `${color.dragOver} border-dashed border-[var(--foreground)]`
          : `${color.bg} ${color.border}`
      }`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className={`flex shrink-0 items-center gap-2 border-b-2 border-inherit px-3 py-2 ${color.header}`}>
        <span className={`size-2.5 border border-foreground/40 ${color.dot}`} />
        <span className="font-pixel text-sm text-foreground">{displayName}</span>
        <span className="ml-auto bg-white/70 px-1.5 font-body text-xs font-semibold text-foreground">
          {cards.length}
        </span>
      </div>
      <div className="min-h-[120px] flex-1 space-y-3 p-2 md:min-h-0 md:overflow-y-auto md:overscroll-contain px-scroll">
        {cards.map(card => (
          <KanbanCard
            key={card._id}
            card={card}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onEdit={onEdit}
            onBuildWithAI={onBuildWithAI}
            columns={columns}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  )
}

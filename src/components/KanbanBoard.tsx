import { useState, useMemo, useRef, useEffect } from 'react'
import type { SheetCard } from '../types'
import { DEFAULT_COLUMNS, getColumnColor } from '../utils/constants'
import { KanbanColumn } from './KanbanColumn'

interface KanbanBoardProps {
  cards: SheetCard[]
  onStatusChange: (card: SheetCard, newStatus: string) => void
  onEdit: (card: SheetCard) => void
  onBuildWithAI: (card: SheetCard) => void
}

export function KanbanBoard({ cards, onStatusChange, onEdit, onBuildWithAI }: KanbanBoardProps) {
  const [_draggedCardId, setDraggedCardId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState(0)
  const tabBarRef = useRef<HTMLDivElement>(null)

  const columns = useMemo(() => {
    const extra = cards
      .map(c => c.status)
      .filter(s => !DEFAULT_COLUMNS.includes(s as typeof DEFAULT_COLUMNS[number]))
    const unique = [...new Set(extra)]
    return [...DEFAULT_COLUMNS, ...unique]
  }, [cards])

  const cardsByColumn = useMemo(() => {
    const grouped: Record<string, SheetCard[]> = {}
    for (const col of columns) {
      grouped[col] = []
    }
    for (const card of cards) {
      const status = card.status
      if (!grouped[status]) {
        grouped[status] = []
      }
      grouped[status].push(card)
    }
    for (const col of Object.keys(grouped)) {
      grouped[col].sort((a, b) => a._priority - b._priority)
    }
    return grouped
  }, [cards, columns])

  const handleDrop = (cardId: string, newStatus: string) => {
    const card = cards.find(c => c._id === cardId)
    if (card && card.status !== newStatus) {
      onStatusChange(card, newStatus)
    }
    setDraggedCardId(null)
  }

  // Scroll active tab into view
  useEffect(() => {
    if (tabBarRef.current) {
      const activeBtn = tabBarRef.current.children[activeTab] as HTMLElement
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
      }
    }
  }, [activeTab])

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Mobile tab bar */}
      <div
        ref={tabBarRef}
        className="md:hidden flex shrink-0 overflow-x-auto border-b-2 border-foreground bg-white scrollbar-none"
        role="tablist"
      >
        {columns.map((status, i) => {
          const color = getColumnColor(status)
          const count = (cardsByColumn[status] ?? []).length
          return (
            <button
              key={status}
              role="tab"
              aria-selected={i === activeTab}
              onClick={() => setActiveTab(i)}
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 border-b-4 px-3 py-2.5 font-pixel text-[13px] ${
                i === activeTab
                  ? `${color.header} border-foreground`
                  : 'border-transparent text-muted-foreground'
              }`}
            >
              <span className={`size-2 ${color.dot}`} />
              {status}
              <span className="bg-white/70 px-1 font-body text-[11px] font-semibold">{count}</span>
            </button>
          )
        })}
      </div>

      {/* Mobile: single column view */}
      <div className="md:hidden min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
        {columns[activeTab] && (
          <KanbanColumn
            status={columns[activeTab]}
            columns={columns}
            cards={cardsByColumn[columns[activeTab]] ?? []}
            onDrop={handleDrop}
            onDragStart={setDraggedCardId}
            onDragEnd={() => setDraggedCardId(null)}
            onEdit={onEdit}
            onBuildWithAI={onBuildWithAI}
            onStatusChange={onStatusChange}
          />
        )}
      </div>

      {/* Desktop: all columns side by side, each scrolls on its own */}
      <div className="hidden min-h-0 flex-1 items-stretch gap-4 overflow-x-auto p-4 px-scroll md:flex">
        {columns.map(status => (
          <KanbanColumn
            key={status}
            status={status}
            columns={columns}
            cards={cardsByColumn[status] ?? []}
            onDrop={handleDrop}
            onDragStart={setDraggedCardId}
            onDragEnd={() => setDraggedCardId(null)}
            onEdit={onEdit}
            onBuildWithAI={onBuildWithAI}
          />
        ))}
      </div>
    </div>
  )
}

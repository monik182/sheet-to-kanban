import { useState, useMemo, useEffect, useCallback } from 'react'
import { HelpCircle, LogOut, MessageSquare } from 'lucide-react'
import type { FilterState, SheetCard } from './types'
import { getConfig, hasRequiredConfig } from './utils/env'
import { saveSession, loadSession, clearSession, saveClaudeKey, loadClaudeKey, clearClaudeKey } from './utils/session'
import { buildCardPrompt } from './utils/claude'
import { useSheets } from './hooks/useSheets'
import { InstructionsModal } from './components/InstructionsModal'
import { LoginScreen } from './components/LoginScreen'
import { KanbanBoard } from './components/KanbanBoard'
import { FilterBar } from './components/FilterBar'
import { PixelLoadingBar } from './components/PixelLoadingBar'
import { NewItemModal } from './components/NewItemModal'
import { ResizableLayout } from './components/ResizableLayout'
import { Button } from '@/components/ui/pixel/button'
import { Alert, AlertDescription } from '@/components/ui/pixel/alert'

const config = getConfig()
const configReady = hasRequiredConfig(config)

const EMPTY_FILTERS: FilterState = { search: '', priority: '', tag: '', saas: '' }

function App() {
  const [apiToken, setApiToken] = useState<string | null>(loadSession)
  const [claudeApiKey, setClaudeApiKey] = useState<string | null>(loadClaudeKey)
  const [showInstructions, setShowInstructions] = useState(!configReady)
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS)
  const [showNewItem, setShowNewItem] = useState(false)
  const [editingCard, setEditingCard] = useState<SheetCard | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatPrompt, setChatPrompt] = useState<string | null>(null)
  const [chatSessionId, setChatSessionId] = useState(0)

  const handleLogin = useCallback((token: string, claudeKey: string) => {
    saveSession(token)
    saveClaudeKey(claudeKey)
    setApiToken(token)
    setClaudeApiKey(claudeKey)
  }, [])

  const handleUnauthorized = useCallback(() => {
    clearSession()
    clearClaudeKey()
    setApiToken(null)
    setClaudeApiKey(null)
    setChatOpen(false)
  }, [])

  const { cards, loading, error, fetchCards, updateCardStatus, addCard, editCard } = useSheets(
    config.apiUrl,
    apiToken ?? '',
    handleUnauthorized
  )

  useEffect(() => {
    if (configReady && apiToken) {
      fetchCards()
    }
  }, [fetchCards, apiToken])

  const filteredCards = useMemo(() => {
    return cards.filter(card => {
      if (filters.search && !card.name.toLowerCase().includes(filters.search.toLowerCase())) return false
      if (filters.priority && card._priority !== parseInt(filters.priority, 10)) return false
      if (filters.tag && !card._tags.includes(filters.tag)) return false
      if (filters.saas && filters.saas !== 'all' && card.canBeSaas.toLowerCase() !== filters.saas) return false
      return true
    })
  }, [cards, filters])

  if (!configReady && showInstructions) {
    return <InstructionsModal dismissable={false} />
  }

  if (!apiToken) {
    return <LoginScreen onLogin={handleLogin} />
  }

  if (loading && cards.length === 0) {
    return <PixelLoadingBar />
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-foreground bg-primary px-3 py-2 md:px-4">
        <h1 className="truncate font-pixel text-lg leading-none text-foreground">Sheet to Kanban</h1>
        <div className="flex shrink-0 items-center gap-2">
          <Button
            onClick={() => {
              setChatOpen(true)
              setChatPrompt(null)
              setChatSessionId(id => id + 1)
            }}
            variant="secondary"
            size="icon"
            title="Chat with AI"
            aria-label="Chat with AI"
          >
            <MessageSquare size={16} />
          </Button>
          <Button
            onClick={() => setShowInstructions(true)}
            variant="secondary"
            size="icon"
            title="Setup instructions"
            aria-label="Setup instructions"
          >
            <HelpCircle size={16} />
          </Button>
          <Button
            onClick={handleUnauthorized}
            variant="secondary"
            size="icon"
            title="Logout"
            aria-label="Logout"
          >
            <LogOut size={16} />
          </Button>
        </div>
      </header>

      {error && (
        <div className="mx-4 mt-3">
          <Alert variant="destructive">
            <AlertDescription>
              {error} — check your environment variable configuration.
            </AlertDescription>
          </Alert>
        </div>
      )}

      {cards.length > 0 && (
        <FilterBar
          filters={filters}
          onChange={setFilters}
          cards={cards}
          filteredCount={filteredCards.length}
          onNewItem={() => setShowNewItem(true)}
        />
      )}

      <div className="min-h-0 flex-1 overflow-hidden">
        <ResizableLayout
          chatOpen={chatOpen}
          initialPrompt={chatPrompt ?? undefined}
          claudeApiKey={claudeApiKey ?? ''}
          onCloseChat={() => { setChatOpen(false); setChatPrompt(null) }}
          chatSessionId={chatSessionId}
        >
          <KanbanBoard
            cards={filteredCards}
            onStatusChange={updateCardStatus}
            onEdit={(card) => setEditingCard(card)}
            onBuildWithAI={(card) => {
              setChatPrompt(buildCardPrompt(card))
              setChatOpen(true)
              setChatSessionId(id => id + 1)
            }}
          />
        </ResizableLayout>
      </div>

      <NewItemModal
        open={showNewItem || !!editingCard}
        onClose={() => { setShowNewItem(false); setEditingCard(null) }}
        onSave={editingCard
          ? (data) => editCard(editingCard._row, data)
          : addCard
        }
        editCard={editingCard ?? undefined}
      />

      {showInstructions && configReady && (
        <InstructionsModal
          dismissable={true}
          onClose={() => setShowInstructions(false)}
        />
      )}
    </div>
  )
}

export default App

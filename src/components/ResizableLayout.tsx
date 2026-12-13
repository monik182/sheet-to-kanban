import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels'
import { ChatPanel } from './ChatPanel'

interface ResizableLayoutProps {
  chatOpen: boolean
  initialPrompt?: string
  claudeApiKey: string
  onCloseChat: () => void
  chatSessionId: number
  children: React.ReactNode
}

export function ResizableLayout({
  chatOpen,
  initialPrompt,
  claudeApiKey,
  onCloseChat,
  chatSessionId,
  children,
}: ResizableLayoutProps) {
  if (!chatOpen) {
    return <>{children}</>
  }

  // A single ChatPanel: a second mounted copy would send the prompt to the API again
  return (
    <PanelGroup orientation="horizontal" className="h-full">
      <Panel defaultSize={50} minSize={30}>
        {children}
      </Panel>
      <PanelResizeHandle className="max-md:hidden w-1 bg-[var(--foreground)] cursor-col-resize hover:bg-[var(--primary)] transition-colors" />
      <Panel defaultSize={50} minSize={30}>
        {/* Full-screen overlay on mobile, side panel on desktop */}
        <div className="h-full max-md:fixed max-md:inset-0 max-md:z-40 bg-[var(--background)]">
          <ChatPanel
            key={chatSessionId}
            claudeApiKey={claudeApiKey}
            initialPrompt={initialPrompt}
            onClose={onCloseChat}
          />
        </div>
      </Panel>
    </PanelGroup>
  )
}

import { useState } from 'react'
import { Button } from '@/components/ui/pixel/button'
import { Input } from '@/components/ui/pixel/input'
import { Label } from '@/components/ui/pixel/label'

interface LoginScreenProps {
  onLogin: (token: string, claudeApiKey: string) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [token, setToken] = useState('')
  const [claudeApiKey, setClaudeApiKey] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (token.trim() && claudeApiKey.trim()) {
      onLogin(token.trim(), claudeApiKey.trim())
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-y-auto bg-background p-4">
      <div className="w-full max-w-md border-2 border-foreground bg-white p-5 shadow-[4px_4px_0_0_var(--foreground)] md:p-6">
        <h1 className="mb-6 text-center font-pixel text-xl leading-none text-foreground">
          Sheet to Kanban
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="api-token">Santo y Seña</Label>
            <Input
              id="api-token"
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter your Santo y Seña"
              className="w-full"
              autoFocus
            />
          </div>
          <div>
            <Label htmlFor="claude-api-key">Claude API Key</Label>
            <Input
              id="claude-api-key"
              type="password"
              value={claudeApiKey}
              onChange={(e) => setClaudeApiKey(e.target.value)}
              placeholder="Enter your Claude API Key"
              className="w-full"
            />
          </div>
          <Button type="submit" className="w-full" disabled={!token.trim() || !claudeApiKey.trim()}>
            Login
          </Button>
        </form>
      </div>
    </div>
  )
}

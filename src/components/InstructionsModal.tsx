import { Button } from '@/components/ui/pixel/button'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/pixel/dialog'
import { Alert, AlertDescription } from '@/components/ui/pixel/alert'

interface InstructionsModalProps {
  onClose?: () => void
  dismissable: boolean
}

export function InstructionsModal({ onClose, dismissable }: InstructionsModalProps) {
  return (
    <Dialog open onOpenChange={(o) => { if (!o && dismissable) onClose?.() }}>
      <DialogContent
        className="md:max-w-2xl"
        onEscapeKeyDown={(e) => { if (!dismissable) e.preventDefault() }}
        onInteractOutside={(e) => { if (!dismissable) e.preventDefault() }}
      >
        <DialogHeader>
          <DialogTitle>Setup Instructions</DialogTitle>
        </DialogHeader>
        <DialogBody>
          {!dismissable && (
            <div className="mb-4">
              <Alert variant="destructive">
                <AlertDescription>
                  Required environment variables are missing. Configure them to get started.
                </AlertDescription>
              </Alert>
            </div>
          )}

          <div className="space-y-4 text-sm font-body text-foreground">
          <section>
            <h3 className="font-pixel text-base text-foreground mb-2">1. Google Sheet Setup</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Ensure the first row has headers: <code className="bg-muted px-1 font-pixel text-xs break-all">priority</code>, <code className="bg-muted px-1 font-pixel text-xs break-all">name</code>, <code className="bg-muted px-1 font-pixel text-xs break-all">status</code>, <code className="bg-muted px-1 font-pixel text-xs break-all">observation</code>, <code className="bg-muted px-1 font-pixel text-xs break-all">tags</code>, <code className="bg-muted px-1 font-pixel text-xs break-all">can be saas</code></li>
            </ul>
          </section>

          <section>
            <h3 className="font-pixel text-base text-foreground mb-2">2. Deploy Cloud Functions</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Deploy the <code className="bg-muted px-1 font-pixel text-xs break-all">getSheet</code> and <code className="bg-muted px-1 font-pixel text-xs break-all">updateCell</code> Cloud Functions from the <code className="bg-muted px-1 font-pixel text-xs break-all">cloud-functions/</code> directory</li>
              <li>Set the <code className="bg-muted px-1 font-pixel text-xs break-all">APP_TOKEN</code> environment variable on the functions for authentication</li>
              <li>Note the base URL (e.g. <code className="bg-muted px-1 font-pixel text-xs break-all">https://region-project.cloudfunctions.net</code>)</li>
            </ul>
          </section>

          <section>
            <h3 className="font-pixel text-base text-foreground mb-2">3. Configure Environment Variables</h3>

            <div className="mt-2">
              <p className="font-medium mb-1">For GitHub Pages (production):</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Go to your repo: <strong>Settings &rarr; Secrets and variables &rarr; Actions</strong></li>
                <li>Add this repository variable:</li>
              </ul>
              <div className="mt-2 overflow-x-auto border-2 border-foreground bg-muted p-3 font-mono text-xs">
                <div>VITE_API_URL=<span className="text-[var(--muted-foreground)]">https://region-project.cloudfunctions.net</span></div>
              </div>
            </div>

            <div className="mt-3">
              <p className="font-medium mb-1">For local development:</p>
              <p>Create a <code className="bg-muted px-1 font-pixel text-xs break-all">.env</code> file in the project root with <code className="bg-muted px-1 font-pixel text-xs break-all">VITE_API_URL</code>. The API token is entered at login.</p>
            </div>
          </section>
        </div>
        </DialogBody>
        <DialogFooter>
          {!dismissable && (
            <Button onClick={() => window.location.reload()} variant="success" className="flex-1 md:flex-none">
              Verify Configuration
            </Button>
          )}
          {dismissable && onClose && (
            <Button onClick={onClose} variant="secondary" className="flex-1 md:flex-none">
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

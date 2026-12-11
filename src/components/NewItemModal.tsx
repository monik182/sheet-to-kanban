import { useState, useEffect } from 'react'
import { DEFAULT_COLUMNS } from '../utils/constants'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/pixel/dialog'
import { Input, Textarea } from '@/components/ui/pixel/input'
import { Label } from '@/components/ui/pixel/label'
import { Button } from '@/components/ui/pixel/button'
import { Badge } from '@/components/ui/pixel/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/pixel/select'

interface ItemData {
  name: string
  priority?: string
  status?: string
  observation?: string
  tags?: string
  canBeSaas?: string
}

interface NewItemModalProps {
  open: boolean
  onClose: () => void
  onSave: (data: ItemData) => Promise<void>
  editCard?: {
    name: string
    priority: string
    status: string
    observation: string
    tags: string
    canBeSaas: string
  }
}

export function NewItemModal({ open, onClose, onSave, editCard }: NewItemModalProps) {
  const [name, setName] = useState('')
  const [priority, setPriority] = useState('')
  const [status, setStatus] = useState('To Do')
  const [observation, setObservation] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [canBeSaas, setCanBeSaas] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (editCard && open) {
      setName(editCard.name)
      setPriority(editCard.priority)
      setStatus(editCard.status || 'To Do')
      setObservation(editCard.observation)
      setTags(editCard.tags ? editCard.tags.split(',').map(t => t.trim()).filter(Boolean) : [])
      setCanBeSaas(editCard.canBeSaas)
    }
  }, [editCard, open])

  const reset = () => {
    setName('')
    setPriority('')
    setStatus('To Do')
    setObservation('')
    setTags([])
    setTagInput('')
    setCanBeSaas('')
  }

  const handleAddTag = () => {
    const trimmed = tagInput.trim()
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed])
    }
    setTagInput('')
  }

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag()
    }
  }

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag))
  }

  const handleSave = async () => {
    if (!name.trim()) return

    setSaving(true)
    try {
      await onSave({
        name: name.trim(),
        priority: priority || undefined,
        status,
        observation: observation || undefined,
        tags: tags.length > 0 ? tags.join(', ') : undefined,
        canBeSaas: canBeSaas || undefined,
      })
      reset()
      onClose()
    } finally {
      setSaving(false)
    }
  }

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      reset()
      onClose()
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editCard ? 'Edit Item' : 'New Item'}</DialogTitle>
        </DialogHeader>

        <DialogBody className="flex flex-col gap-4">
          <div>
            <Label htmlFor="item-name">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="item-name"
              placeholder="Item name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="item-priority">Priority</Label>
              <Select value={priority || '_none'} onValueChange={v => setPriority(v === '_none' ? '' : v)}>
                <SelectTrigger id="item-priority">
                  <SelectValue placeholder="No priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="_none">No priority</SelectItem>
                  {[1, 2, 3, 4, 5].map(p => (
                    <SelectItem key={p} value={String(p)}>P{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="item-status">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger id="item-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DEFAULT_COLUMNS.map(col => (
                    <SelectItem key={col} value={col}>{col}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="item-observation">Observation</Label>
            <Input
              aria-label="Observation"
              placeholder="Notes or observations"
              value={observation}
              onChange={e => setObservation(e.target.value)}
              className="md:hidden"
            />
            <Textarea
              id="item-observation"
              rows={3}
              placeholder="Notes or observations"
              value={observation}
              onChange={e => setObservation(e.target.value)}
              className="hidden md:block md:resize-y"
            />
          </div>

          <div>
            <Label htmlFor="item-tag">Tags</Label>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tags.map(tag => (
                  <Badge
                    key={tag}
                    asChild
                  >
                    <button type="button" onClick={() => handleRemoveTag(tag)} aria-label={`Remove tag ${tag}`} className="cursor-pointer">
                      {tag}
                      <span aria-hidden="true">&times;</span>
                    </button>
                  </Badge>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <Input
                id="item-tag"
                placeholder="Add tag..."
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                className="flex-1"
              />
              <Button
                type="button"
                onClick={handleAddTag}
                variant="secondary"
                disabled={!tagInput.trim()}
                aria-label="Add tag"
              >
                +
              </Button>
            </div>
          </div>

          <div>
            <Label htmlFor="item-saas">Can be SaaS</Label>
            <Select value={canBeSaas || '_none'} onValueChange={v => setCanBeSaas(v === '_none' ? '' : v)}>
              <SelectTrigger id="item-saas">
                <SelectValue placeholder="Not specified" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="_none">Not specified</SelectItem>
                <SelectItem value="Yes">Yes</SelectItem>
                <SelectItem value="No">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </DialogBody>

        <DialogFooter>
          <Button onClick={handleSave} disabled={!name.trim() || saving} variant="success">
            {saving ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

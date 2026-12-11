import { useMemo, useState } from 'react'
import type { SheetCard, FilterState } from '../types'
import { Input } from '@/components/ui/pixel/input'
import { Button } from '@/components/ui/pixel/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/pixel/select'

interface FilterBarProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  cards: SheetCard[]
  filteredCount: number
  onNewItem: () => void
}

const EMPTY_FILTERS: FilterState = { search: '', priority: '', tag: '', saas: '' }

export function FilterBar({ filters, onChange, cards, filteredCount, onNewItem }: FilterBarProps) {
  const [filtersOpen, setFiltersOpen] = useState(false)

  const priorities = useMemo(() => {
    const set = new Set(cards.map(c => c._priority))
    return [...set].sort((a, b) => a - b)
  }, [cards])

  const tags = useMemo(() => {
    const set = new Set(cards.flatMap(c => c._tags))
    return [...set].sort()
  }, [cards])

  const hasFilters = filters.search || filters.priority || filters.tag || (filters.saas && filters.saas !== 'all')

  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value })
  }

  const count = (
    <span className="font-pixel text-xs text-muted-foreground">
      {filteredCount} of {cards.length} ideas{hasFilters ? ' (filtered)' : ''}
    </span>
  )

  const filterControls = (
    <>
      <Select value={filters.priority || '_all'} onValueChange={v => update('priority', v === '_all' ? '' : v)}>
        <SelectTrigger aria-label="Filter by priority" className="md:w-40">
          <SelectValue placeholder="All priorities" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="_all">All priorities</SelectItem>
          {priorities.map(p => (
            <SelectItem key={p} value={String(p)}>P{p}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.tag || '_all'} onValueChange={v => update('tag', v === '_all' ? '' : v)}>
        <SelectTrigger aria-label="Filter by tag" className="md:w-36">
          <SelectValue placeholder="All tags" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="_all">All tags</SelectItem>
          {tags.map(t => (
            <SelectItem key={t} value={t}>{t}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.saas || 'all'} onValueChange={v => update('saas', v)}>
        <SelectTrigger aria-label="Filter by SaaS" className="md:w-36">
          <SelectValue placeholder="SaaS: All" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">SaaS: All</SelectItem>
          <SelectItem value="yes">SaaS: Yes</SelectItem>
          <SelectItem value="no">SaaS: No</SelectItem>
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button onClick={() => onChange(EMPTY_FILTERS)} variant="link" size="sm">
          Clear
        </Button>
      )}
    </>
  )

  return (
    <div className="shrink-0 border-b-2 border-foreground bg-white px-3 py-2.5 md:px-4">
      <div className="flex items-center gap-2 md:gap-3">
        <Input
          type="search"
          aria-label="Search ideas"
          placeholder="Search ideas..."
          value={filters.search}
          onChange={e => update('search', e.target.value)}
          className="min-w-0 flex-1 md:w-72 md:flex-none"
        />

        <Button
          onClick={() => setFiltersOpen(!filtersOpen)}
          variant={hasFilters ? 'warning' : 'secondary'}
          size="icon"
          className="md:hidden"
          aria-label="Toggle filters"
          aria-expanded={filtersOpen}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
            <path d="M3 4h18l-7 9v6l-4 2v-8z" />
          </svg>
        </Button>

        <Button onClick={onNewItem} variant="success" className="shrink-0">
          + New
        </Button>

        <div className="hidden items-center gap-3 md:flex">{filterControls}</div>

        <div className="ml-auto hidden md:block">{count}</div>
      </div>

      {filtersOpen && (
        <div className="mt-2.5 grid grid-cols-2 gap-2 border-t-2 border-dashed border-foreground/30 pt-2.5 md:hidden">
          {filterControls}
          <div className="col-span-2">{count}</div>
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import { Bookmark, StickyNote, X } from 'lucide-react'

interface CardActionsProps {
  itemId: string
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  note: string
  onSaveNote: (id: string, content: string) => void
  extra?: React.ReactNode
}

export function CardActions({
  itemId,
  isFavorite,
  onToggleFavorite,
  note,
  onSaveNote,
  extra,
}: CardActionsProps) {
  const [noteOpen, setNoteOpen] = useState(false)
  const [draft, setDraft] = useState(note)
  const hasNote = note.trim().length > 0

  const handleOpenNote = () => {
    setDraft(note)
    setNoteOpen((prev) => !prev)
  }

  const handleSave = () => {
    onSaveNote(itemId, draft)
    setNoteOpen(false)
  }

  return (
    <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleFavorite(itemId)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              isFavorite
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'border-[var(--border-color)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
            aria-pressed={isFavorite}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            <span>{isFavorite ? '已收藏' : '收藏'}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenNote}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              hasNote || noteOpen
                ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                : 'border-[var(--border-color)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
            aria-expanded={noteOpen}
          >
            <StickyNote className="h-3.5 w-3.5" />
            <span>{hasNote ? '编辑笔记' : '记笔记'}</span>
          </button>
        </div>

        {extra && <div className="flex items-center gap-1.5">{extra}</div>}
      </div>

      {hasNote && !noteOpen && (
        <div className="mt-2.5 rounded-md border border-amber-500/25 bg-amber-500/[0.06] px-3 py-2 text-xs text-[var(--text-secondary)]">
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400 mr-2">
            NOTE
          </span>
          <span className="whitespace-pre-wrap">{note}</span>
        </div>
      )}

      {noteOpen && (
        <div className="mt-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              我的笔记（自动存入浏览器 localStorage）
            </span>
            <button
              type="button"
              onClick={() => setNoteOpen(false)}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              aria-label="关闭笔记"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <textarea
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="记录灵感、适用项目，或给 AI 的改写想法..."
            className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
          <div className="mt-2 flex items-center justify-between">
            {hasNote ? (
              <button
                type="button"
                onClick={() => {
                  onSaveNote(itemId, '')
                  setDraft('')
                  setNoteOpen(false)
                }}
                className="text-xs text-[var(--text-muted)] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
              >
                清空笔记
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                className="rounded-md px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-md bg-[var(--text-primary)] px-3 py-1 text-xs font-medium text-[var(--bg-page)] hover:opacity-90 cursor-pointer"
              >
                保存笔记
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

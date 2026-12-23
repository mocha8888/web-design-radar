interface TagBarProps {
  tags: string[]
  activeTag: string
  onSelectTag: (tag: string) => void
}

export function TagBar({ tags, activeTag, onSelectTag }: TagBarProps) {
  if (tags.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="标签筛选">
      <button
        type="button"
        onClick={() => onSelectTag('ALL')}
        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
          activeTag === 'ALL'
            ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
            : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
        }`}
      >
        全部
      </button>
      {tags.map((tag) => {
        const active = activeTag === tag
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag(active ? 'ALL' : tag)}
            className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
              active
                ? 'bg-[var(--accent)] text-white'
                : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tag}
          </button>
        )
      })}
    </div>
  )
}

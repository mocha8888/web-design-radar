import { useState, useRef } from 'react'
import { Download, Upload, X, CheckCircle2, AlertCircle } from 'lucide-react'
import type { UserBackupPayload } from '../types'

interface BackupModalProps {
  open: boolean
  onClose: () => void
  favoritesCount: number
  notesCount: number
  promptsCount: number
  onExport: () => UserBackupPayload
  onImport: (rawText: string) => { ok: boolean; message: string }
}

export function BackupModal({
  open,
  onClose,
  favoritesCount,
  notesCount,
  promptsCount,
  onExport,
  onImport,
}: BackupModalProps) {
  const [pasteText, setPasteText] = useState('')
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!open) return null

  const handleDownload = () => {
    const data = onExport()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `web-design-radar-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
    setFeedback({ ok: true, message: '备份 JSON 文件已开始下载。' })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : ''
      const res = onImport(text)
      setFeedback(res)
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handlePasteImport = () => {
    if (!pasteText.trim()) {
      setFeedback({ ok: false, message: '请先粘贴 JSON 内容。' })
      return
    }
    const res = onImport(pasteText)
    setFeedback(res)
    if (res.ok) setPasteText('')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
    >
      <div className="surface-card w-full max-w-lg rounded-xl p-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
          <div>
            <h2 id="backup-modal-title" className="text-base font-semibold">
              个人数据备份与恢复（JSON）
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              所有收藏、笔记和自定义提示词均保存在当前浏览器的 localStorage
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            aria-label="关闭弹窗"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5">
            <div className="font-mono text-lg font-semibold">{favoritesCount}</div>
            <div className="text-[11px] text-[var(--text-muted)]">已收藏</div>
          </div>
          <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5">
            <div className="font-mono text-lg font-semibold">{notesCount}</div>
            <div className="text-[11px] text-[var(--text-muted)]">条笔记</div>
          </div>
          <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5">
            <div className="font-mono text-lg font-semibold">{promptsCount}</div>
            <div className="text-[11px] text-[var(--text-muted)]">条提示词</div>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div className="rounded-lg border border-[var(--border-color)] p-3.5">
            <div className="text-xs font-semibold">1. 导出备份文件</div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              将收藏、笔记与提示词库导出为本地 `.json` 文件，方便归档或迁移到另一台设备。
            </p>
            <button
              type="button"
              onClick={handleDownload}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-page)] hover:opacity-90 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>下载 JSON 备份</span>
            </button>
          </div>

          <div className="rounded-lg border border-[var(--border-color)] p-3.5">
            <div className="text-xs font-semibold">2. 导入备份文件</div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              选择之前导出的 `.json` 文件，或直接粘贴 JSON 内容恢复。
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium hover:border-[var(--text-primary)] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>选择 JSON 文件导入</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="或者将 JSON 内容粘贴到这里..."
              className="mt-2.5 w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] p-2 font-mono text-[11px] focus:border-[var(--accent)] focus:outline-none"
            />
            {pasteText.trim() && (
              <button
                type="button"
                onClick={handlePasteImport}
                className="mt-2 rounded-md border border-[var(--border-strong)] px-3 py-1 text-xs font-medium hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                从粘贴内容导入
              </button>
            )}
          </div>
        </div>

        {feedback && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
              feedback.ok
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'bg-red-500/10 text-red-700 dark:text-red-300'
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </div>
    </div>
  )
}

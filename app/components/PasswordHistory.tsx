'use client'

import { useState } from 'react'
import type { PasswordHistoryEntry } from '@/lib/types'
import { useClipboard } from '@/hooks/use-clipboard'

interface PasswordHistoryProps {
  history: PasswordHistoryEntry[]
  onRemove: (id: string) => void
  onClear: () => void
}

/**
 * Formats a timestamp into a readable date/time string
 */
function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`

  // For older entries, show formatted date
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Password history component
 * Displays a list of previously generated passwords with timestamps
 */
export default function PasswordHistory({
  history,
  onRemove,
  onClear,
}: PasswordHistoryProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { copy } = useClipboard()

  const handleCopy = (password: string) => {
    copy(password)
  }

  if (history.length === 0) {
    return null
  }

  return (
    <div className="history-section">
      <button
        className="history-toggle"
        onClick={() => setIsExpanded(!isExpanded)}
        type="button"
        aria-expanded={isExpanded}
        aria-label={`${isExpanded ? 'Hide' : 'Show'} password history`}
      >
        <span className="history-toggle-text">
          Password History ({history.length})
        </span>
        <span className="history-toggle-icon" aria-hidden="true">
          {isExpanded ? '▼' : '▶'}
        </span>
      </button>

      {isExpanded && (
        <div className="history-content">
          <div className="history-header">
            <span className="history-count">
              {history.length} {history.length === 1 ? 'password' : 'passwords'}
            </span>
            {history.length > 0 && (
              <button
                className="history-clear"
                onClick={onClear}
                type="button"
                aria-label="Clear all password history"
              >
                Clear All
              </button>
            )}
          </div>

          <ul className="history-list" role="list">
            {history.map((entry) => (
              <li key={entry.id} className="history-item">
                <div className="history-item-content">
                  <code className="history-password">{entry.password}</code>
                  <span className="history-timestamp">
                    {formatTimestamp(entry.timestamp)}
                  </span>
                </div>
                <div className="history-item-actions">
                  <button
                    className="history-action"
                    onClick={() => handleCopy(entry.password)}
                    type="button"
                    aria-label={`Copy password ${entry.password}`}
                    title="Copy"
                  >
                    📋
                  </button>
                  <button
                    className="history-action"
                    onClick={() => onRemove(entry.id)}
                    type="button"
                    aria-label={`Remove password ${entry.password}`}
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}


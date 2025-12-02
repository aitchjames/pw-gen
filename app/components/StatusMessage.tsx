'use client'

interface StatusMessageProps {
  message: string
  type: 'success' | 'error' | ''
}

/**
 * Status message component for user feedback
 */
export default function StatusMessage({ message, type }: StatusMessageProps) {
  if (!message) return null

  return (
    <span
      className={`status ${type ? 'show' : ''}`}
      aria-live="polite"
      role="status"
    >
      {message}
    </span>
  )
}


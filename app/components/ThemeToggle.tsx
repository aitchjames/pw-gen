'use client'

interface ThemeToggleProps {
  isDarkMode: boolean
  onToggle: () => void
}

/**
 * Theme toggle button component
 */
export default function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      type="button"
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      <span aria-hidden="true">{isDarkMode ? '🌙' : '☀️'}</span>
    </button>
  )
}


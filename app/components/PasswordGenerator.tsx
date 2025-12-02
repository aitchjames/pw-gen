'use client'

import { useTheme } from '@/hooks/use-theme'
import { usePasswordGenerator } from '@/hooks/use-password-generator'
import { usePasswordHistory } from '@/hooks/use-password-history'
import { useClipboard } from '@/hooks/use-clipboard'
import ThemeToggle from './ThemeToggle'
import PasswordInput from './PasswordInput'
import StatusMessage from './StatusMessage'
import PasswordHistory from './PasswordHistory'
import LoadingState from './LoadingState'

/**
 * Main password generator component
 * Orchestrates theme, password generation, clipboard functionality, and history
 */
export default function PasswordGenerator() {
  const { isDarkMode, toggleTheme, isMounted } = useTheme()
  const { history, addPassword, removePassword, clearAll } = usePasswordHistory()
  const { copy, status, statusMessage } = useClipboard()
  
  const { password, isGenerating, regenerate } = usePasswordGenerator()

  const handleCopy = async () => {
    const result = await copy(password)
    // Only add to history if copy was successful
    if (result.success) {
      addPassword(password)
    }
  }

  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return <LoadingState />
  }

  return (
    <main className="wrap">
      <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />

      <h1>Password Generator</h1>
      <p className="hint">
        Generate a secure 6-6-6 format password:{' '}
        <code>xxxxxx-xxxxxx-xxxxxx</code>. Uses a safe character set with
        secure randomness.
      </p>

      <div className="row" role="group" aria-label="Password controls">
        <PasswordInput password={password} isGenerating={isGenerating} />

        <div className="btns">
          <button
            className="accent"
            onClick={regenerate}
            type="button"
            disabled={isGenerating}
            aria-label="Generate new password"
          >
            Regenerate
          </button>
          <button
            onClick={handleCopy}
            type="button"
            disabled={!password || isGenerating}
            aria-label="Copy password to clipboard"
          >
            Copy
          </button>
        </div>
      </div>

      <div className="meta">
        <span>Charset excludes ambiguous characters (0, l, I, O)</span>
        <StatusMessage message={statusMessage} type={status} />
      </div>

      <PasswordHistory
        history={history}
        onRemove={removePassword}
        onClear={clearAll}
      />
    </main>
  )
}

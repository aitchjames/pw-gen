'use client'

interface PasswordInputProps {
  password: string
  isGenerating: boolean
}

/**
 * Password input display component
 */
export default function PasswordInput({ password, isGenerating }: PasswordInputProps) {
  return (
    <div className="input-wrapper">
      <input
        className={`out ${isGenerating ? 'regenerating' : ''}`}
        id="password"
        type="text"
        inputMode="none"
        autoComplete="off"
        readOnly
        aria-label="Generated password"
        value={password}
        aria-busy={isGenerating}
      />
    </div>
  )
}


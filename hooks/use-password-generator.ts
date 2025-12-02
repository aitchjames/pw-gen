import { useState, useCallback, useEffect, useRef } from 'react'
import { generateGroupedPassword } from '@/lib/utils/password'
import { PASSWORD_CONFIG } from '@/lib/constants'

/**
 * Custom hook for password generation
 * Handles password state, regeneration, and loading states
 * 
 * @returns Password state and generation function
 */
export function usePasswordGenerator() {
  const [password, setPassword] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const generate = useCallback(() => {
    // Clear any pending timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    setIsGenerating(true)

    timeoutRef.current = setTimeout(() => {
      const result = generateGroupedPassword({
        groupLength: PASSWORD_CONFIG.GROUP_LENGTH,
        groups: PASSWORD_CONFIG.GROUPS,
        separator: PASSWORD_CONFIG.SEPARATOR,
      })
      setPassword(result.password)
      setIsGenerating(false)
      timeoutRef.current = null
    }, PASSWORD_CONFIG.REGENERATION_DELAY_MS)
  }, [])

  // Generate initial password on mount
  useEffect(() => {
    generate()

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [generate])

  return {
    password,
    isGenerating,
    regenerate: generate,
  }
}


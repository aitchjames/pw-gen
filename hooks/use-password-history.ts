import { useState, useEffect, useCallback } from 'react'
import type { PasswordHistoryEntry } from '@/lib/types'
import {
  loadPasswordHistory,
  savePasswordHistory,
  addPasswordToHistory,
  removePasswordFromHistory,
  clearPasswordHistory as clearHistory,
} from '@/lib/utils/history'

/**
 * Custom hook for managing password history
 * Handles loading, saving, and managing password history entries
 * 
 * @returns History state and management functions
 */
export function usePasswordHistory() {
  const [history, setHistory] = useState<PasswordHistoryEntry[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load history on mount
  useEffect(() => {
    const loadedHistory = loadPasswordHistory()
    setHistory(loadedHistory)
    setIsLoaded(true)
  }, [])

  // Save history whenever it changes
  useEffect(() => {
    if (isLoaded) {
      savePasswordHistory(history)
    }
  }, [history, isLoaded])

  const addPassword = useCallback((password: string) => {
    setHistory((prev) => addPasswordToHistory(password, prev))
  }, [])

  const removePassword = useCallback((id: string) => {
    setHistory((prev) => removePasswordFromHistory(id, prev))
  }, [])

  const clearAll = useCallback(() => {
    setHistory([])
    clearHistory()
  }, [])

  return {
    history,
    addPassword,
    removePassword,
    clearAll,
    isLoaded,
  }
}


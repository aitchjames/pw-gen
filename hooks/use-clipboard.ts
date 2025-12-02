import { useState, useEffect, useCallback } from 'react'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { STATUS_DURATIONS } from '@/lib/constants'
import type { StatusType } from '@/lib/types'

/**
 * Custom hook for clipboard operations
 * Handles copy operations and status messages
 * 
 * @returns Copy function and status state
 */
export function useClipboard() {
  const [status, setStatus] = useState<StatusType>('')
  const [statusMessage, setStatusMessage] = useState<string>('')

  const copy = useCallback(async (text: string) => {
    const result = await copyToClipboard(text)
    
    setStatus(result.success ? 'success' : 'error')
    setStatusMessage(result.message)
    
    return result
  }, [])

  // Auto-clear status message after duration
  useEffect(() => {
    if (!status) return

    const duration =
      status === 'success' ? STATUS_DURATIONS.SUCCESS_MS : STATUS_DURATIONS.ERROR_MS

    const timeoutId = setTimeout(() => {
      setStatus('')
      setStatusMessage('')
    }, duration)

    return () => clearTimeout(timeoutId)
  }, [status])

  return {
    copy,
    status,
    statusMessage,
  }
}


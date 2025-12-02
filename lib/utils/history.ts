import { PASSWORD_HISTORY_CONFIG } from '@/lib/constants'
import type { PasswordHistoryEntry, PasswordHistoryStorage } from '@/lib/types'

/**
 * Generates a unique ID for a history entry
 */
function generateEntryId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

/**
 * Loads password history from localStorage
 */
export function loadPasswordHistory(): PasswordHistoryEntry[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = localStorage.getItem(PASSWORD_HISTORY_CONFIG.STORAGE_KEY)
    if (!stored) return []

    const data: PasswordHistoryStorage = JSON.parse(stored)
    // Convert timestamp strings back to Date objects
    return data.entries.map((entry) => ({
      ...entry,
      createdAt: new Date(entry.timestamp),
    }))
  } catch (error) {
    console.error('Failed to load password history:', error)
    return []
  }
}

/**
 * Saves password history to localStorage
 */
export function savePasswordHistory(entries: PasswordHistoryEntry[]): void {
  if (typeof window === 'undefined') return

  try {
    const data: PasswordHistoryStorage = {
      entries: entries.slice(0, PASSWORD_HISTORY_CONFIG.MAX_ENTRIES),
      maxEntries: PASSWORD_HISTORY_CONFIG.MAX_ENTRIES,
    }
    localStorage.setItem(
      PASSWORD_HISTORY_CONFIG.STORAGE_KEY,
      JSON.stringify(data)
    )
  } catch (error) {
    console.error('Failed to save password history:', error)
  }
}

/**
 * Adds a new password to history
 */
export function addPasswordToHistory(
  password: string,
  existingHistory: PasswordHistoryEntry[] = []
): PasswordHistoryEntry[] {
  // Don't add duplicate passwords consecutively
  if (
    existingHistory.length > 0 &&
    existingHistory[0].password === password
  ) {
    return existingHistory
  }

  const newEntry: PasswordHistoryEntry = {
    id: generateEntryId(),
    password,
    timestamp: Date.now(),
    createdAt: new Date(),
  }

  const updatedHistory = [newEntry, ...existingHistory]
  return updatedHistory.slice(0, PASSWORD_HISTORY_CONFIG.MAX_ENTRIES)
}

/**
 * Removes a password entry from history by ID
 */
export function removePasswordFromHistory(
  id: string,
  existingHistory: PasswordHistoryEntry[]
): PasswordHistoryEntry[] {
  return existingHistory.filter((entry) => entry.id !== id)
}

/**
 * Clears all password history
 */
export function clearPasswordHistory(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(PASSWORD_HISTORY_CONFIG.STORAGE_KEY)
}


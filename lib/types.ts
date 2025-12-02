/**
 * Password generation options
 */
export interface PasswordOptions {
  groupLength?: number
  groups?: number
  separator?: string
}

/**
 * Password generation result
 */
export interface PasswordResult {
  password: string
  groups: string[]
}

/**
 * Clipboard operation result
 */
export interface ClipboardResult {
  success: boolean
  message: string
}

/**
 * Status message type
 */
export type StatusType = 'success' | 'error' | ''

/**
 * Password history entry
 */
export interface PasswordHistoryEntry {
  id: string
  password: string
  timestamp: number
  createdAt: Date
}

/**
 * Password history storage structure
 */
export interface PasswordHistoryStorage {
  entries: PasswordHistoryEntry[]
  maxEntries: number
}


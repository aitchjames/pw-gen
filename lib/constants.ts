/**
 * Character sets for password generation
 * Excludes ambiguous characters: 0, l, I, O
 */
export const PASSWORD_CHARSETS = {
  LETTERS: 'abcdefghjkmnpqrstuvwxyz',
  NUMBERS: '23456789',
} as const

/**
 * Password generation constraints
 */
export const PASSWORD_CONFIG = {
  MAX_NUMBERS: 3,
  MAX_CONSECUTIVE_NUMBERS: 3,
  GROUP_LENGTH: 6,
  GROUPS: 3,
  SEPARATOR: '-',
  REGENERATION_DELAY_MS: 150,
} as const

/**
 * Status message display durations
 */
export const STATUS_DURATIONS = {
  SUCCESS_MS: 2000,
  ERROR_MS: 3000,
} as const

/**
 * Theme storage key
 */
export const THEME_STORAGE_KEY = 'theme' as const

/**
 * Theme mode types
 */
export type ThemeMode = 'light' | 'dark'

/**
 * Password history storage configuration
 */
export const PASSWORD_HISTORY_CONFIG = {
  STORAGE_KEY: 'password-history',
  MAX_ENTRIES: 50,
} as const

